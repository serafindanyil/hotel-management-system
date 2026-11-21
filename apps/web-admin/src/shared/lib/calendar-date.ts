import { HOTEL_TIME_ZONE } from '../config';

const DATE_INPUT_PATTERN = /^[1-9]\d{3}-\d{2}-\d{2}$/;

const TODAY_LOCALE = 'en-CA';

const isRealCalendarDate = (value: string): boolean => {
  const [year, month, day] = value.split('-').map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
};

export const isDateInput = (value: string): boolean =>
  DATE_INPUT_PATTERN.test(value) && isRealCalendarDate(value);

export const parseDateParam = (value: string | null): string | undefined =>
  value !== null && isDateInput(value) ? value : undefined;

export const todayInHotelZone = (): string =>
  new Intl.DateTimeFormat(TODAY_LOCALE, { timeZone: HOTEL_TIME_ZONE }).format(new Date());

export const currentYearInHotelZone = (): number => Number(todayInHotelZone().slice(0, 4));
