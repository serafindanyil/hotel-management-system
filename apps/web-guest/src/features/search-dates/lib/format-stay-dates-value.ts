import type { SearchDates } from '../types/search-dates';

import { SEARCH_DATES_COPY as COPY } from '../config/search-dates-copy';
import { toViewedMonth } from './viewed-month';

const YEAR_END = 4;
const DAY_START = 8;

const formatDayMonth = (isoDate: string): string =>
  `${Number(isoDate.slice(DAY_START))} ${COPY.monthShortNames[toViewedMonth(isoDate).month]}`;

const getYear = (isoDate: string): string => isoDate.slice(0, YEAR_END);

const formatDayMonthYear = (isoDate: string): string =>
  `${formatDayMonth(isoDate)} ${getYear(isoDate)}`;

const joinRange = (start: string, end: string): string =>
  `${start}${COPY.rangeSeparator}${end}`;

export const formatStayDatesValue = ({ checkIn, checkOut }: SearchDates): string => {
  if (checkIn === '' && checkOut === '') return '';
  if (checkIn === '') return joinRange(COPY.pendingDate, formatDayMonthYear(checkOut));
  if (checkOut === '') return joinRange(formatDayMonthYear(checkIn), COPY.pendingDate);
  if (getYear(checkIn) !== getYear(checkOut)) {
    return joinRange(formatDayMonthYear(checkIn), formatDayMonthYear(checkOut));
  }
  return joinRange(formatDayMonth(checkIn), formatDayMonthYear(checkOut));
};
