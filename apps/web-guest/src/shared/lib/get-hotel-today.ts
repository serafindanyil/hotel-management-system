import { HOTEL_TIME_ZONE } from '@/shared/config';

const TODAY_FORMAT = new Intl.DateTimeFormat('en-CA', {
  timeZone: HOTEL_TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

export const getHotelToday = (now: Date = new Date()): string => TODAY_FORMAT.format(now);
