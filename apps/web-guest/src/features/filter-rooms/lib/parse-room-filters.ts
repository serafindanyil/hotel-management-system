import type { Amenity } from '@/entities/room';
import type { RawSearchParams, RoomFilters } from '../types/room-filters';

import { AMENITIES, isRoomCategory } from '@/entities/room';

import {
  AMENITIES_SEPARATOR,
  INTEGER_PATTERN,
  MAX_GUESTS,
  MAX_PRICE_UAH,
  MIN_GUESTS,
  QUERY_PARAMS,
} from '../config/filter-rooms-config';

const parseIntegerInRange = (
  value: string | null,
  min: number,
  max: number,
): number | undefined => {
  if (value === null || !INTEGER_PATTERN.test(value)) return undefined;
  const parsed = Number(value);
  return parsed >= min && parsed <= max ? parsed : undefined;
};

const parseCategory = (value: string | null): RoomFilters['category'] =>
  isRoomCategory(value) ? value : undefined;

const parseAmenities = (value: string | null): Amenity[] => {
  const requested = (value ?? '').split(AMENITIES_SEPARATOR);
  return AMENITIES.filter((amenity) => requested.includes(amenity));
};

export const parseRoomFilters = (params: RawSearchParams): RoomFilters => ({
  category: parseCategory(params.get(QUERY_PARAMS.category)),
  minPrice: parseIntegerInRange(params.get(QUERY_PARAMS.minPrice), 0, MAX_PRICE_UAH),
  maxPrice: parseIntegerInRange(params.get(QUERY_PARAMS.maxPrice), 0, MAX_PRICE_UAH),
  guests: parseIntegerInRange(params.get(QUERY_PARAMS.guests), MIN_GUESTS, MAX_GUESTS),
  amenities: parseAmenities(params.get(QUERY_PARAMS.amenities)),
});
