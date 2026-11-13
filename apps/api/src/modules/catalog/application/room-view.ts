import type { Money } from '../../../shared/money.js';
import type { Amenity } from '../domain/amenity.js';
import type { Room } from '../domain/room.js';
import type { RoomCategory } from '../domain/room-category.js';
import type { RoomPhoto } from '../domain/room-photo.js';

export type RoomPhotoView = { id: string; storageKey: string };

export type RoomSummaryView = {
  id: string;
  number: string;
  category: RoomCategory;
  nightlyPrice: Money;
  capacity: number;
  beds: number;
  amenities: readonly Amenity[];
  firstPhoto: RoomPhotoView | null;
  onSale: boolean;
};

export type RoomDetailsView = Omit<RoomSummaryView, 'firstPhoto'> & {
  description: string;
  photos: RoomPhotoView[];
};

export const toRoomPhotoView = (photo: RoomPhoto): RoomPhotoView => ({
  id: photo.id,
  storageKey: photo.storageKey,
});

export const toRoomSummaryView = (room: Room): RoomSummaryView => ({
  id: room.id,
  number: room.number,
  category: room.category,
  nightlyPrice: room.nightlyPrice,
  capacity: room.capacity,
  beds: room.beds,
  amenities: room.amenities,
  firstPhoto: room.photos[0] === undefined ? null : toRoomPhotoView(room.photos[0]),
  onSale: room.onSale,
});

export const toRoomDetailsView = (room: Room): RoomDetailsView => ({
  id: room.id,
  number: room.number,
  category: room.category,
  nightlyPrice: room.nightlyPrice,
  capacity: room.capacity,
  beds: room.beds,
  amenities: room.amenities,
  onSale: room.onSale,
  description: room.description,
  photos: room.photos.map(toRoomPhotoView),
});
