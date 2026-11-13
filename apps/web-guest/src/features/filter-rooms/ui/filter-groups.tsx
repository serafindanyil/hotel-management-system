'use client';

import type { FilterGroupsProps } from '../types/filter-props';

import { useRoomFilters } from '../model/use-room-filters';
import { AmenitiesFilter } from './amenities-filter';
import { CategoryFilter } from './category-filter';
import { GuestsFilter } from './guests-filter';
import { PriceFilter } from './price-filter';

const GROUPS_CLASSES = {
  panel:
    'flex flex-col gap-md [&>fieldset:not(:first-child)]:border-t [&>fieldset:not(:first-child)]:border-neutral-100 [&>fieldset:not(:first-child)]:pt-md',
  sheet:
    'flex flex-col gap-lg [&>fieldset:not(:first-child)]:border-t [&>fieldset:not(:first-child)]:border-neutral-100 [&>fieldset:not(:first-child)]:pt-lg',
} as const;

export const FilterGroups = ({ layout }: FilterGroupsProps) => {
  const { state, actions } = useRoomFilters();
  const { filters, hasPriceRangeError } = state;

  return (
    <div className={GROUPS_CLASSES[layout]}>
      <CategoryFilter layout={layout} value={filters.category} onChange={actions.setCategory} />
      <PriceFilter
        minPrice={filters.minPrice}
        maxPrice={filters.maxPrice}
        hasRangeError={hasPriceRangeError}
        onCommit={actions.setPriceRange}
      />
      <GuestsFilter value={filters.guests} onChange={actions.setGuests} />
      <AmenitiesFilter layout={layout} selected={filters.amenities} onToggle={actions.toggleAmenity} />
    </div>
  );
};
