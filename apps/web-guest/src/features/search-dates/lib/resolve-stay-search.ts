import type { SearchDates, StaySearch } from '../types/search-dates';

import { SEARCH_DATE_PARAMS } from '../config/search-dates-config';
import { isCalendarDate } from './is-calendar-date';

const UNDATED_SEARCH: StaySearch = { kind: 'undated' };
const INVALID_SEARCH: StaySearch = { kind: 'invalid' };

const readParam = (params: Pick<URLSearchParams, 'get'>, name: string): string =>
  params.get(name) ?? '';

const isCalendarRange = ({ checkIn, checkOut }: SearchDates): boolean =>
  isCalendarDate(checkIn) && isCalendarDate(checkOut);

export const resolveStaySearch = (params: Pick<URLSearchParams, 'get'>): StaySearch => {
  const dates: SearchDates = {
    checkIn: readParam(params, SEARCH_DATE_PARAMS.checkIn),
    checkOut: readParam(params, SEARCH_DATE_PARAMS.checkOut),
  };
  if (dates.checkIn === '' || dates.checkOut === '') return UNDATED_SEARCH;
  return isCalendarRange(dates) ? { kind: 'dated', dates } : INVALID_SEARCH;
};
