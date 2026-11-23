import type { Amenity } from './amenity.js';
import type { Room } from './room.js';
import type { RoomCategory } from './room-category.js';

export type RoomSearchFilter = {
  category?: RoomCategory;
  // Inclusive bounds in kopiykas.
  minPriceMinor?: number;
  maxPriceMinor?: number;
  // Rooms that sleep at least this many guests.
  guests?: number;
  // Rooms that have every one of these.
  amenities?: readonly Amenity[];
  includeOffSale: boolean;
  // Rooms to leave out of the result.
  excludedIds?: readonly string[];
};

export abstract class RoomRepository {
  // Ordered by nightly price, then room number.
  abstract search(filter: RoomSearchFilter): Promise<Room[]>;

  abstract findById(id: string): Promise<Room | null>;

  // The rooms found, photos included, on sale or not; an unknown id is skipped.
  abstract findByIds(ids: readonly string[]): Promise<Room[]>;

  // Inserts a new room; throws RoomNumberTakenError when another room has the number.
  abstract create(room: Room): Promise<void>;

  // Writes the room's details only, so a concurrent sale-state change stays; throws
  // RoomNumberTakenError when another room has the number.
  abstract saveDetails(room: Room): Promise<void>;

  // Writes the room's sale state only, so a concurrent details edit stays.
  abstract saveSaleState(room: Room): Promise<void>;

  // Runs the change on the room under its row lock and stores the photos it added,
  // removed or moved in the same transaction; throws RoomNotFoundError when the room is missing.
  // The change must not wait on anything outside the database.
  abstract changePhotos<T>(roomId: string, change: (room: Room) => T): Promise<T>;
}
