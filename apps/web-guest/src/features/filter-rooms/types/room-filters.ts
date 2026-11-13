import type { roomsList } from '@/shared/types';

import type { Amenity, RoomCategory } from '@/entities/room';

export type RoomFilters = {
  category?: RoomCategory;
  minPrice?: number;
  maxPrice?: number;
  guests?: number;
  amenities: Amenity[];
};

export type RoomsListInput = NonNullable<Parameters<typeof roomsList>[0]>;

export type RawSearchParams = Pick<URLSearchParams, 'get'>;

export type PageSearchParams = Record<string, string | string[] | undefined>;

export type RoomFilterChip = { key: string; label: string; remove: Partial<RoomFilters> };
