import type { Amenity } from '../domain/amenity.js';
import type { RoomCategory } from '../domain/room-category.js';
import type { RoomPhoto } from '../domain/room-photo.js';
import type { RoomDetailsView, RoomPhotoView } from './room-view.js';

import { randomUUID } from 'node:crypto';

import { Injectable, Logger } from '@nestjs/common';

import { PhotoRuleError, RoomNotFoundError } from '../domain/errors.js';
import { getFileExtension, getMimeType, MAX_PHOTO_BYTES, parsePhotoType } from '../domain/photo-type.js';
import { Room } from '../domain/room.js';
import { RoomRepository } from '../domain/room-repository.js';
import { PhotoStorage } from './ports/photo-storage.js';
import { toRoomDetailsView, toRoomPhotoView } from './room-view.js';

import { Money } from '../../../shared/money.js';

export type NewRoom = {
  number: string;
  category: RoomCategory;
  nightlyPriceMinor: number;
  capacity: number;
  beds: number;
  amenities: readonly Amenity[];
  description: string;
};

export type PhotoUpload = { bytes: Uint8Array; mimeType: string };

export type RoomChanges = Partial<NewRoom>;

const toDetailChanges = ({ nightlyPriceMinor, ...rest }: RoomChanges) => ({
  ...rest,
  ...(nightlyPriceMinor === undefined ? {} : { nightlyPrice: Money.ofMinor(nightlyPriceMinor) }),
});

@Injectable()
export class RoomService {
  private readonly logger = new Logger(RoomService.name);

  constructor(
    private readonly rooms: RoomRepository,
    private readonly storage: PhotoStorage,
  ) {}

  async create(input: NewRoom, userId: string | null): Promise<RoomDetailsView> {
    const { nightlyPriceMinor, ...rest } = input;
    const room = Room.create(randomUUID(), {
      ...rest,
      nightlyPrice: Money.ofMinor(nightlyPriceMinor),
    });
    await this.rooms.create(room);
    this.logger.log({ msg: 'room created', userId, objectId: room.id });
    return toRoomDetailsView(room);
  }

  async update(roomId: string, changes: RoomChanges, userId: string | null): Promise<RoomDetailsView> {
    const room = await this.load(roomId);
    room.updateDetails(toDetailChanges(changes));
    await this.rooms.saveDetails(room);
    this.logger.log({ msg: 'room updated', userId, objectId: room.id });
    return toRoomDetailsView(room);
  }

  async withdraw(roomId: string, userId: string | null): Promise<RoomDetailsView> {
    const room = await this.load(roomId);
    room.withdraw();
    await this.rooms.saveSaleState(room);
    this.logger.log({ msg: 'room withdrawn', userId, objectId: room.id });
    return toRoomDetailsView(room);
  }

  async restore(roomId: string, userId: string | null): Promise<RoomDetailsView> {
    const room = await this.load(roomId);
    room.putOnSale();
    await this.rooms.saveSaleState(room);
    this.logger.log({ msg: 'room restored', userId, objectId: room.id });
    return toRoomDetailsView(room);
  }

  // The file goes to storage first, so the room's row lock is held only for the database work.
  async addPhoto(roomId: string, upload: PhotoUpload, userId: string | null): Promise<RoomPhotoView> {
    const type = parsePhotoType(upload.mimeType);
    if (type === null) throw new PhotoRuleError('A photo must be a JPEG, PNG or WebP image.');
    if (upload.bytes.byteLength > MAX_PHOTO_BYTES) throw new PhotoRuleError('A photo must be at most 5 MB.');
    const photoId = randomUUID();
    const draft = {
      id: photoId,
      storageKey: `rooms/${roomId}/${photoId}.${getFileExtension(type)}`,
      createdAt: new Date(),
    };
    await this.storage.put(draft.storageKey, upload.bytes, getMimeType(type));
    let photo: RoomPhoto;
    try {
      photo = await this.rooms.changePhotos(roomId, (room) => room.addPhoto(draft));
    } catch (error) {
      await this.deleteFile(draft.storageKey);
      throw error;
    }
    this.logger.log({ msg: 'photo added', userId, objectId: roomId, photoId });
    return toRoomPhotoView(photo);
  }

  // The photos come back in the stored order; an unchanged order writes and logs nothing.
  async reorderPhotos(roomId: string, photoIds: readonly string[], userId: string | null): Promise<RoomPhotoView[]> {
    const { changed, photos } = await this.rooms.changePhotos(roomId, (room) => ({
      changed: room.reorderPhotos(photoIds),
      photos: room.photos,
    }));
    if (changed) this.logger.log({ msg: 'photos reordered', userId, objectId: roomId });
    return photos.map(toRoomPhotoView);
  }

  async removePhoto(roomId: string, photoId: string, userId: string | null): Promise<void> {
    const photo = await this.rooms.changePhotos(roomId, (room) => room.removePhoto(photoId));
    this.logger.log({ msg: 'photo removed', userId, objectId: roomId, photoId });
    await this.deleteFile(photo.storageKey);
  }

  // A file that cannot be deleted stays behind as an orphan; the caller's outcome does not change.
  private async deleteFile(storageKey: string): Promise<void> {
    try {
      await this.storage.delete(storageKey);
    } catch {
      this.logger.warn(`Photo file ${storageKey} left in storage`);
    }
  }

  private async load(roomId: string): Promise<Room> {
    const room = await this.rooms.findById(roomId);
    if (room === null) throw new RoomNotFoundError();
    return room;
  }
}
