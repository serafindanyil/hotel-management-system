import type { Amenity, RoomCategory } from '../types/room-labels';

export const ROOM_CATEGORIES = [
  'ECONOMY',
  'STANDARD',
  'LUXURY',
] as const satisfies readonly RoomCategory[];

export const AMENITIES = [
  'WIFI',
  'AIR_CONDITIONING',
  'TV',
  'MINIBAR',
  'BALCONY',
  'SAFE',
  'KETTLE',
  'BATHTUB',
] as const satisfies readonly Amenity[];

export const ROOM_CATEGORY_LABELS = {
  ECONOMY: 'Economy',
  STANDARD: 'Standard',
  LUXURY: 'Luxury',
} as const satisfies Record<RoomCategory, string>;

export const AMENITY_LABELS = {
  WIFI: 'Wi-Fi',
  AIR_CONDITIONING: 'Air conditioning',
  TV: 'TV',
  MINIBAR: 'Minibar',
  BALCONY: 'Balcony',
  SAFE: 'Safe',
  KETTLE: 'Kettle',
  BATHTUB: 'Bathtub',
} as const satisfies Record<Amenity, string>;
