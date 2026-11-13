import type { RoomFilters, RoomsListInput } from '../types/room-filters';

import { KOPIYKAS_PER_UAH } from '../config/filter-rooms-config';
import { getEffectiveFilters } from './price-range';

const toKopiykas = (uah: number | undefined): number | undefined =>
  uah === undefined ? undefined : uah * KOPIYKAS_PER_UAH;

export const getRoomsListInput = (filters: RoomFilters): RoomsListInput => {
  const { category, minPrice, maxPrice, guests, amenities } = getEffectiveFilters(filters);
  return {
    category,
    minPriceMinor: toKopiykas(minPrice),
    maxPriceMinor: toKopiykas(maxPrice),
    guests,
    amenities: amenities.length > 0 ? amenities : undefined,
  };
};
