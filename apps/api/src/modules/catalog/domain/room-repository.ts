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
};

export abstract class RoomRepository {
  // Ordered by nightly price, then room number.
  abstract search(filter: RoomSearchFilter): Promise<Room[]>;

  abstract findById(id: string): Promise<Room | null>;

  // Stores a new room or the changed details and sale state of a stored one; throws
  // RoomNumberTakenError when another room has the number.
  abstract save(room: Room): Promise<void>;

  // Runs the change on the room under its row lock and stores the photos it added or
  // removed in the same transaction; throws RoomNotFoundError when the room is missing.
  // The change must not wait on anything outside the database.
  abstract changePhotos<T>(roomId: string, change: (room: Room) => T): Promise<T>;
}
