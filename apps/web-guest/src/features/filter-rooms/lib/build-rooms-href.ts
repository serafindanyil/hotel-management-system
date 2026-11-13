import type { RoomFilters } from '../types/room-filters';

import { ROUTES } from '@/shared/config';

import { buildFiltersQuery } from './build-filters-query';

export const buildRoomsHref = (filters: Partial<RoomFilters> = {}): string => {
  const query = buildFiltersQuery(new URLSearchParams(), { amenities: [], ...filters });
  return query ? `${ROUTES.rooms}?${query}` : ROUTES.rooms;
};
