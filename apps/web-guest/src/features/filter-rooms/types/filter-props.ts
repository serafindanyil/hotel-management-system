import type { ReactNode } from 'react';

import type { Amenity, RoomCategory } from '@/entities/room';
import type { RoomFilters } from './room-filters';

export type FilterLayout = 'panel' | 'sheet';

export type FilterGroupProps = { title: string; children: ReactNode };

export type FilterGroupsProps = { layout: FilterLayout };

export type FilterSheetProps = { resultCount: number | undefined };

export type CategoryOptionProps = {
  name: string;
  label: string;
  isChecked: boolean;
  layout: FilterLayout;
  onSelect: () => void;
};

export type AmenityOptionProps = {
  amenity: Amenity;
  isChecked: boolean;
  layout: FilterLayout;
  onToggle: () => void;
};

export type CategoryFilterProps = {
  layout: FilterLayout;
  value: RoomCategory | undefined;
  onChange: (category: RoomCategory | undefined) => void;
};

export type PriceFilterProps = {
  minPrice: number | undefined;
  maxPrice: number | undefined;
  hasRangeError: boolean;
  onCommit: (values: Pick<RoomFilters, 'minPrice' | 'maxPrice'>) => void;
};

export type GuestsFilterProps = {
  value: number | undefined;
  onChange: (guests: number | undefined) => void;
};

export type AmenitiesFilterProps = {
  layout: FilterLayout;
  selected: Amenity[];
  onToggle: (amenity: Amenity) => void;
};
