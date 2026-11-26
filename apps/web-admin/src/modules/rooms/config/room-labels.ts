import type { Amenity, RoomCategory } from '../types/room-types';

import { ROOM_CATEGORY_LABELS } from '@/shared/config';

export const ROOM_CATEGORIES = [
  'ECONOMY',
  'STANDARD',
  'LUXURY',
] as const satisfies readonly RoomCategory[];

export const ROOM_CATEGORY_OPTIONS = ROOM_CATEGORIES.map((category) => ({
  value: category,
  label: ROOM_CATEGORY_LABELS[category],
}));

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
