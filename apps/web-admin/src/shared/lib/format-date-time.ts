import { HOTEL_TIME_ZONE } from '../config';

const DATE_TIME_LOCALE = 'en-GB';

const DATE_TIME_FORMAT = {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone: HOTEL_TIME_ZONE,
} as const satisfies Intl.DateTimeFormatOptions;

export const formatDateTime = (isoInstant: string): string => {
  const date = new Date(isoInstant);
  if (Number.isNaN(date.getTime())) return isoInstant;
  return date.toLocaleString(DATE_TIME_LOCALE, DATE_TIME_FORMAT);
};
