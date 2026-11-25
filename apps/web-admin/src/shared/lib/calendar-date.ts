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

const MS_PER_DAY = 86_400_000;

const ISO_DATE_LENGTH = 10;

const toUtcMs = (date: string): number => {
  const [year, month, day] = date.split('-').map(Number);
  return Date.UTC(year, month - 1, day);
};

const formatUtcMs = (ms: number): string => new Date(ms).toISOString().slice(0, ISO_DATE_LENGTH);

export const addDays = (date: string, days: number): string =>
  formatUtcMs(toUtcMs(date) + days * MS_PER_DAY);

export const getMonthRange = (date: string): { from: string; to: string } => {
  const [year, month] = date.split('-').map(Number);
  return {
    from: formatUtcMs(Date.UTC(year, month - 1, 1)),
    to: formatUtcMs(Date.UTC(year, month, 0)),
  };
};
