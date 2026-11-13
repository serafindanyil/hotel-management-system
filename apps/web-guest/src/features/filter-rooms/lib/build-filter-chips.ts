import type { RoomFilterChip, RoomFilters } from '../types/room-filters';

import { AMENITY_LABELS, ROOM_CATEGORY_LABELS } from '@/entities/room';
import { formatMoney, pluralize } from '@/shared/lib';

import { FILTER_ROOMS_COPY } from '../config/filter-rooms-copy';
import { KOPIYKAS_PER_UAH } from '../config/filter-rooms-config';
import { getEffectiveFilters } from './price-range';

const formatPriceBound = (prefix: string, uah: number): string =>
  `${prefix} ${formatMoney(uah * KOPIYKAS_PER_UAH)}`;

const buildCategoryChips = ({ category }: RoomFilters): RoomFilterChip[] =>
  category
    ? [{ key: 'category', label: ROOM_CATEGORY_LABELS[category], remove: { category: undefined } }]
    : [];

const buildPriceChips = ({ minPrice, maxPrice }: RoomFilters): RoomFilterChip[] => {
  const chips: RoomFilterChip[] = [];
  if (minPrice !== undefined) {
    const label = formatPriceBound(FILTER_ROOMS_COPY.priceFrom, minPrice);
    chips.push({ key: 'minPrice', label, remove: { minPrice: undefined } });
  }
  if (maxPrice !== undefined) {
    const label = formatPriceBound(FILTER_ROOMS_COPY.priceUpTo, maxPrice);
    chips.push({ key: 'maxPrice', label, remove: { maxPrice: undefined } });
  }
  return chips;
};

const buildGuestsChips = ({ guests }: RoomFilters): RoomFilterChip[] => {
  if (guests === undefined) return [];
  const unit = pluralize(
    guests,
    FILTER_ROOMS_COPY.guestsChipSingular,
    FILTER_ROOMS_COPY.guestsChipPlural,
  );
  return [{ key: 'guests', label: `${guests} ${unit}`, remove: { guests: undefined } }];
};

const buildAmenityChips = ({ amenities }: RoomFilters): RoomFilterChip[] =>
  amenities.map((amenity) => ({
    key: amenity,
    label: AMENITY_LABELS[amenity],
    remove: { amenities: amenities.filter((item) => item !== amenity) },
  }));

export const buildRoomFilterChips = (filters: RoomFilters): RoomFilterChip[] => {
  const effective = getEffectiveFilters(filters);
  return [
    ...buildCategoryChips(effective),
    ...buildPriceChips(effective),
    ...buildGuestsChips(effective),
    ...buildAmenityChips(effective),
  ];
};
