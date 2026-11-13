import type { RoomFilters } from '../types/room-filters';

import {
  AMENITIES_SEPARATOR,
  ENCODED_AMENITIES_SEPARATOR,
  QUERY_PARAMS,
} from '../config/filter-rooms-config';

const FILTER_PARAM_NAMES: string[] = Object.values(QUERY_PARAMS);

const setNumber = (search: URLSearchParams, name: string, value: number | undefined): void => {
  if (value !== undefined) search.set(name, String(value));
};

const setFilters = (search: URLSearchParams, filters: RoomFilters): void => {
  if (filters.category) search.set(QUERY_PARAMS.category, filters.category);
  setNumber(search, QUERY_PARAMS.minPrice, filters.minPrice);
  setNumber(search, QUERY_PARAMS.maxPrice, filters.maxPrice);
  setNumber(search, QUERY_PARAMS.guests, filters.guests);
  if (filters.amenities.length > 0) {
    search.set(QUERY_PARAMS.amenities, filters.amenities.join(AMENITIES_SEPARATOR));
  }
};

export const buildFiltersQuery = (current: URLSearchParams, filters: RoomFilters): string => {
  const search = new URLSearchParams(current);
  for (const name of FILTER_PARAM_NAMES) search.delete(name);
  setFilters(search, filters);
  return search.toString().replaceAll(ENCODED_AMENITIES_SEPARATOR, AMENITIES_SEPARATOR);
};
