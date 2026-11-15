import type { RoomFilters, RoomsListInput } from '../types/room-filters';

import { toMinor } from '@/shared/lib';

import { getEffectiveFilters } from './price-range';

const toOptionalMinor = (uah: number | undefined): number | undefined =>
  uah === undefined ? undefined : toMinor(uah);

export const getRoomsListInput = (filters: RoomFilters): RoomsListInput => {
  const { category, minPrice, maxPrice, guests, amenities } = getEffectiveFilters(filters);
  return {
    category,
    minPriceMinor: toOptionalMinor(minPrice),
    maxPriceMinor: toOptionalMinor(maxPrice),
    guests,
    amenities: amenities.length > 0 ? amenities : undefined,
  };
};
