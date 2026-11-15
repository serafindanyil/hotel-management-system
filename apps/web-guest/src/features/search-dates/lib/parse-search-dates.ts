import type { SearchDates } from '../types/search-dates';

import { DATE_PATTERN, SEARCH_DATE_PARAMS } from '../config/search-dates-config';

const parseDateParam = (value: string | null): string =>
  value !== null && DATE_PATTERN.test(value) ? value : '';

export const parseSearchDates = (params: Pick<URLSearchParams, 'get'>): SearchDates => ({
  checkIn: parseDateParam(params.get(SEARCH_DATE_PARAMS.checkIn)),
  checkOut: parseDateParam(params.get(SEARCH_DATE_PARAMS.checkOut)),
});
