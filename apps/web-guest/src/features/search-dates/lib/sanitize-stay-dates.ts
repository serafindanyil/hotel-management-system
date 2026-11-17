import type { SearchDates } from '../types/search-dates';

import { DATE_PATTERN } from '../config/search-dates-config';
import { isInvalidDateRange } from './is-invalid-date-range';

const EMPTY_STAY_DATES: SearchDates = { checkIn: '', checkOut: '' };

const isDateString = (value: unknown): value is string =>
  typeof value === 'string' && DATE_PATTERN.test(value);

const parseStoredDates = (value: unknown): SearchDates | null => {
  if (typeof value !== 'object' || value === null) return null;
  if (!('checkIn' in value) || !('checkOut' in value)) return null;
  const { checkIn, checkOut } = value;
  const isCheckInValid = isDateString(checkIn);
  const isCheckOutValid = checkOut === '' || isDateString(checkOut);
  if (!isCheckInValid || !isCheckOutValid) return null;
  return { checkIn, checkOut };
};

export const sanitizeStayDates = (value: unknown, todayIso: string): SearchDates => {
  const dates = parseStoredDates(value);
  if (!dates || dates.checkIn < todayIso) return EMPTY_STAY_DATES;
  return isInvalidDateRange(dates) ? EMPTY_STAY_DATES : dates;
};
