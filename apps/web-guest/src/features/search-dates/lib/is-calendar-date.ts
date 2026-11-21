import { toIsoDate } from '@/shared/lib';

import { DATE_PATTERN } from '../config/search-dates-config';

export const isCalendarDate = (value: string): boolean => {
  if (!DATE_PATTERN.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && toIsoDate(date) === value;
};
