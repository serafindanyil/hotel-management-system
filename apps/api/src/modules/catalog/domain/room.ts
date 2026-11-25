import type { Money } from '../../../shared/money.js';
import type { Amenity } from './amenity.js';
import type { RoomCategory } from './room-category.js';
import type { RoomPhotoDraft } from './room-photo.js';

import { PhotoRuleError, PhotosChangedError, RoomPhotoNotFoundError, RoomRuleError } from './errors.js';
import { AMENITIES } from './amenity.js';
import { RoomPhoto } from './room-photo.js';

export const MAX_ROOM_PHOTOS = 10;

export type RoomValues = {
  id: string;
  number: string;
  category: RoomCategory;
  nightlyPrice: Money;
  capacity: number;
  beds: number;
  amenities: readonly Amenity[];
  description: string;
  onSale: boolean;
  photos: readonly RoomPhoto[];
};

// What a manager sets on a room; the rest of a room's values are not edited here.
export type RoomDetails = Pick<
  RoomValues,
  'number' | 'category' | 'nightlyPrice' | 'capacity' | 'beds' | 'amenities' | 'description'
>;

const MAX_NUMBER_LENGTH = 10;
const MAX_DESCRIPTION_LENGTH = 2000;
const NUMBER_PATTERN = /^[A-Za-z0-9-]+$/;

const assertValidDetails = (details: RoomDetails): void => {
  const number = details.number.trim();
  if (number.length < 1 || number.length > MAX_NUMBER_LENGTH || !NUMBER_PATTERN.test(number)) {
    throw new RoomRuleError(`The number must be 1 to ${MAX_NUMBER_LENGTH} letters, digits or hyphens.`);
  }
  const description = details.description.trim();
  if (description.length < 1 || description.length > MAX_DESCRIPTION_LENGTH) {
    throw new RoomRuleError(`The description must be 1 to ${MAX_DESCRIPTION_LENGTH} characters.`);
  }
  if (details.capacity < 1 || details.beds < 1) {
    throw new RoomRuleError('Capacity and beds must be at least 1.');
  }
  if (details.nightlyPrice.amountMinor < 1) {
    throw new RoomRuleError('The nightly price must be positive.');
  }
};

const trimText = (details: RoomDetails): RoomDetails => ({
  ...details,
  number: details.number.trim(),
  description: details.description.trim(),
});

const byAmenityOrder = (a: Amenity, b: Amenity): number => AMENITIES.indexOf(a) - AMENITIES.indexOf(b);

const byPosition = (a: RoomPhoto, b: RoomPhoto): number => a.position - b.position || a.id.localeCompare(b.id);

// A bookable room with its photos; amenities read in the list's order, photos by position.
export class Room {
  private constructor(private values: RoomValues) {}

  // A new room is on sale and has no photos.
  static create(id: string, details: RoomDetails): Room {
    assertValidDetails(details);
    return Room.restore({ ...trimText(details), id, onSale: true, photos: [] });
  }

  static restore(values: RoomValues): Room {
    return new Room({
      ...values,
      amenities: [...values.amenities].sort(byAmenityOrder),
      photos: [...values.photos].sort(byPosition),
    });
  }

  get id(): string {
    return this.values.id;
  }

  get number(): string {
    return this.values.number;
  }

  get category(): RoomCategory {
    return this.values.category;
  }

  get nightlyPrice(): Money {
    return this.values.nightlyPrice;
  }

  get capacity(): number {
    return this.values.capacity;
  }

  get beds(): number {
    return this.values.beds;
  }

  get amenities(): readonly Amenity[] {
    return this.values.amenities;
  }

  get description(): string {
    return this.values.description;
  }

  get onSale(): boolean {
    return this.values.onSale;
  }

  get photos(): readonly RoomPhoto[] {
    return this.values.photos;
  }

  // Changes the given details and keeps the others; nothing changes when a value is invalid.
  updateDetails(changes: Partial<RoomDetails>): void {
    const details: RoomDetails = {
      number: changes.number ?? this.values.number,
      category: changes.category ?? this.values.category,
      nightlyPrice: changes.nightlyPrice ?? this.values.nightlyPrice,
      capacity: changes.capacity ?? this.values.capacity,
      beds: changes.beds ?? this.values.beds,
      amenities: changes.amenities ?? this.values.amenities,
      description: changes.description ?? this.values.description,
    };
    assertValidDetails(details);
    this.values = {
      ...this.values,
      ...trimText(details),
      amenities: [...details.amenities].sort(byAmenityOrder),
    };
  }

  // Taking a room off sale twice changes nothing.
  withdraw(): void {
    this.values = { ...this.values, onSale: false };
  }

  // Putting a room on sale twice changes nothing.
  putOnSale(): void {
    this.values = { ...this.values, onSale: true };
  }

  // Adds the photo as the room's last one, one place after the highest, and returns it.
  addPhoto(draft: RoomPhotoDraft): RoomPhoto {
    if (this.values.photos.length >= MAX_ROOM_PHOTOS) {
      throw new PhotoRuleError(`A room holds at most ${MAX_ROOM_PHOTOS} photos.`);
    }
    const last = this.values.photos.at(-1);
    const photo = RoomPhoto.restore({ ...draft, position: last === undefined ? 0 : last.position + 1 });
    this.values = { ...this.values, photos: [...this.values.photos, photo] };
    return photo;
  }

  // Returns the removed photo so the caller can delete its file.
  removePhoto(photoId: string): RoomPhoto {
    const photo = this.values.photos.find((candidate) => candidate.id === photoId);
    if (photo === undefined) throw new RoomPhotoNotFoundError();
    this.values = {
      ...this.values,
      photos: this.values.photos.filter((candidate) => candidate !== photo),
    };
    return photo;
  }

  // Puts the photos in the given order and returns true; returns false when the order is
  // already that. Throws PhotosChangedError unless the ids are exactly the room's photos.
  reorderPhotos(photoIds: readonly string[]): boolean {
    const current = this.values.photos;
    const known = new Set(current.map((photo) => photo.id));
    const isSameSet =
      photoIds.length === current.length &&
      new Set(photoIds).size === photoIds.length &&
      photoIds.every((id) => known.has(id));
    if (!isSameSet) throw new PhotosChangedError();
    if (photoIds.every((id, index) => current[index]?.id === id)) return false;
    const ordered = [...current].sort((a, b) => photoIds.indexOf(a.id) - photoIds.indexOf(b.id));
    this.values = {
      ...this.values,
      photos: ordered.map((photo, index) => photo.withPosition(index)),
    };
    return true;
  }
}
