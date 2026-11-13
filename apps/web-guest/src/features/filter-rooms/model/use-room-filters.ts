'use client';

import type { Amenity, RoomCategory } from '@/entities/room';
import type { RoomFilterChip, RoomFilters } from '../types/room-filters';

import { usePathname, useSearchParams } from 'next/navigation';

import { buildRoomFilterChips } from '../lib/build-filter-chips';
import { buildFiltersQuery } from '../lib/build-filters-query';
import { parseRoomFilters } from '../lib/parse-room-filters';
import { isPriceRangeInverted } from '../lib/price-range';

type PriceRange = Pick<RoomFilters, 'minPrice' | 'maxPrice'>;

const EMPTY_FILTERS: RoomFilters = { amenities: [] };

const buildUrl = (pathname: string, query: string): string =>
  query ? `${pathname}?${query}` : pathname;

export const useRoomFilters = () => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const filters = parseRoomFilters(searchParams);

  const apply = (next: RoomFilters): void => {
    const query = buildFiltersQuery(searchParams, next);
    window.history.pushState(null, '', buildUrl(pathname, query));
  };
  const patch = (changes: Partial<RoomFilters>): void => apply({ ...filters, ...changes });

  const setCategory = (category: RoomCategory | undefined): void => patch({ category });
  const setGuests = (guests: number | undefined): void => patch({ guests });
  const setPriceRange = ({ minPrice, maxPrice }: PriceRange): void =>
    patch({ minPrice, maxPrice });
  const toggleAmenity = (amenity: Amenity): void =>
    patch({
      amenities: filters.amenities.includes(amenity)
        ? filters.amenities.filter((item) => item !== amenity)
        : [...filters.amenities, amenity],
    });
  const removeChip = ({ remove }: RoomFilterChip): void => patch(remove);
  const clear = (): void => apply(EMPTY_FILTERS);

  return {
    state: {
      filters,
      chips: buildRoomFilterChips(filters),
      hasPriceRangeError: isPriceRangeInverted(filters),
    },
    actions: { setCategory, setGuests, setPriceRange, toggleAmenity, removeChip, clear },
  };
};
