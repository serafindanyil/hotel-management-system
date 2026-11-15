import type { SearchDates } from '../types/search-dates';

import { ROUTES } from '@/shared/config';

import { SEARCH_DATE_PARAMS } from '../config/search-dates-config';

const setOrDeleteParam = (params: URLSearchParams, name: string, value: string): void => {
  if (value) {
    params.set(name, value);
    return;
  }
  params.delete(name);
};

export const buildSearchRoomsHref = (
  { checkIn, checkOut }: SearchDates,
  currentQuery = '',
): string => {
  const params = new URLSearchParams(currentQuery);
  setOrDeleteParam(params, SEARCH_DATE_PARAMS.checkIn, checkIn);
  setOrDeleteParam(params, SEARCH_DATE_PARAMS.checkOut, checkOut);
  const query = params.toString();
  return query ? `${ROUTES.rooms}?${query}` : ROUTES.rooms;
};
