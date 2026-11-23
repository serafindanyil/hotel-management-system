import type { Room as RoomRecord, RoomPhoto as RoomPhotoRecord } from '../../../generated/prisma/client.js';
import type { RoomRepository, RoomSearchFilter } from '../domain/room-repository.js';

import { Injectable } from '@nestjs/common';

import { RoomNotFoundError, RoomNumberTakenError } from '../domain/errors.js';
import { Room } from '../domain/room.js';
import { RoomPhoto } from '../domain/room-photo.js';

import { PrismaService } from '../../../infrastructure/prisma/prisma.service.js';

import { Prisma } from '../../../generated/prisma/client.js';

import { Money } from '../../../shared/money.js';

const UNIQUE_VIOLATION = 'P2002';

const isUniqueViolation = (error: unknown): boolean =>
  error instanceof Prisma.PrismaClientKnownRequestError && error.code === UNIQUE_VIOLATION;

type RoomRecordWithPhotos = RoomRecord & { photos: RoomPhotoRecord[] };

const WITH_PHOTOS = { photos: true } satisfies Prisma.RoomInclude;

const BY_PRICE_THEN_NUMBER: Prisma.RoomOrderByWithRelationInput[] = [
  { nightlyPriceMinor: 'asc' },
  { number: 'asc' },
];

const toDomain = (record: RoomRecordWithPhotos): Room =>
  Room.restore({
    id: record.id,
    number: record.number,
    category: record.category,
    nightlyPrice: Money.ofMinor(record.nightlyPriceMinor),
    capacity: record.capacity,
    beds: record.beds,
    amenities: record.amenities,
    description: record.description,
    onSale: record.onSale,
    photos: record.photos.map((photo) => RoomPhoto.restore(photo)),
  });

const toDetailColumns = (room: Room) => ({
  number: room.number,
  category: room.category,
  nightlyPriceMinor: room.nightlyPrice.amountMinor,
  capacity: room.capacity,
  beds: room.beds,
  amenities: [...room.amenities],
  description: room.description,
});

const PHOTO_TRANSACTION_OPTIONS = { maxWait: 2000, timeout: 5000 };

const hasItems = (ids: readonly string[] | undefined): ids is readonly string[] =>
  ids !== undefined && ids.length > 0;

const toWhere = (filter: RoomSearchFilter): Prisma.RoomWhereInput => ({
  onSale: filter.includeOffSale ? undefined : true,
  category: filter.category,
  nightlyPriceMinor: { gte: filter.minPriceMinor, lte: filter.maxPriceMinor },
  capacity: { gte: filter.guests },
  amenities: filter.amenities === undefined ? undefined : { hasEvery: [...filter.amenities] },
  id: hasItems(filter.excludedIds) ? { notIn: [...filter.excludedIds] } : undefined,
});

@Injectable()
export class PrismaRoomRepository implements RoomRepository {
  constructor(private readonly prisma: PrismaService) {}

  async search(filter: RoomSearchFilter): Promise<Room[]> {
    const records = await this.prisma.room.findMany({
      where: toWhere(filter),
      include: WITH_PHOTOS,
      orderBy: BY_PRICE_THEN_NUMBER,
    });
    return records.map(toDomain);
  }

  async findById(id: string): Promise<Room | null> {
    const record = await this.prisma.room.findUnique({ where: { id }, include: WITH_PHOTOS });
    return record === null ? null : toDomain(record);
  }

  async findByIds(ids: readonly string[]): Promise<Room[]> {
    const records = await this.prisma.room.findMany({
      where: { id: { in: [...ids] } },
      include: WITH_PHOTOS,
      orderBy: BY_PRICE_THEN_NUMBER,
    });
    return records.map(toDomain);
  }

  // Photos are stored through their own operations, never by these writes.
  async create(room: Room): Promise<void> {
    try {
      await this.prisma.room.create({
        data: { id: room.id, ...toDetailColumns(room), onSale: room.onSale },
      });
    } catch (error) {
      throw isUniqueViolation(error) ? new RoomNumberTakenError() : error;
    }
  }

  async saveDetails(room: Room): Promise<void> {
    try {
      await this.prisma.room.update({ where: { id: room.id }, data: toDetailColumns(room) });
    } catch (error) {
      throw isUniqueViolation(error) ? new RoomNumberTakenError() : error;
    }
  }

  async saveSaleState(room: Room): Promise<void> {
    await this.prisma.room.update({ where: { id: room.id }, data: { onSale: room.onSale } });
  }

  async changePhotos<T>(roomId: string, change: (room: Room) => T): Promise<T> {
    return this.prisma.$transaction(async (tx) => {
      const locked = await tx.$queryRaw<{ id: string }[]>`
        SELECT "id" FROM "Room" WHERE "id" = ${roomId}::uuid FOR UPDATE`;
      if (locked.length === 0) throw new RoomNotFoundError();
      const record = await tx.room.findUniqueOrThrow({
        where: { id: roomId },
        include: WITH_PHOTOS,
      });
      const room = toDomain(record);
      const positionsBefore = new Map(room.photos.map((photo) => [photo.id, photo.position]));
      const result = change(room);
      const after = new Set(room.photos.map((photo) => photo.id));
      const added = room.photos.filter((photo) => !positionsBefore.has(photo.id));
      const moved = room.photos.filter(
        (photo) => positionsBefore.has(photo.id) && positionsBefore.get(photo.id) !== photo.position,
      );
      const removedIds = [...positionsBefore.keys()].filter((id) => !after.has(id));
      if (removedIds.length > 0) await tx.roomPhoto.deleteMany({ where: { id: { in: removedIds } } });
      if (added.length > 0) {
        await tx.roomPhoto.createMany({
          data: added.map((photo) => ({
            id: photo.id,
            roomId,
            storageKey: photo.storageKey,
            createdAt: photo.createdAt,
            position: photo.position,
          })),
        });
      }
      for (const photo of moved) {
        await tx.roomPhoto.update({ where: { id: photo.id }, data: { position: photo.position } });
      }
      return result;
    }, PHOTO_TRANSACTION_OPTIONS);
  }
}
