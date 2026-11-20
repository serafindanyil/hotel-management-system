import { HOTEL_TIME_ZONE } from '@/shared/config';

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

const WEEKDAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

const RANGE_SEPARATOR = ' – ';
const DAY_DIGITS = 2;

const INSTANT_FORMAT = new Intl.DateTimeFormat('en-GB', {
  timeZone: HOTEL_TIME_ZONE,
  day: '2-digit',
  month: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

const toUtcDate = (isoDate: string): Date => new Date(`${isoDate}T00:00:00Z`);

export const formatDayMonth = (isoDate: string): string => {
  const date = toUtcDate(isoDate);
  const day = String(date.getUTCDate()).padStart(DAY_DIGITS, '0');
  return `${day} ${MONTH_NAMES[date.getUTCMonth()]}`;
};

export const formatWeekdayDate = (isoDate: string): string =>
  `${WEEKDAY_NAMES[toUtcDate(isoDate).getUTCDay()]}, ${formatDayMonth(isoDate)}`;

export const formatWeekdayDateYear = (isoDate: string): string =>
  `${formatWeekdayDate(isoDate)} ${toUtcDate(isoDate).getUTCFullYear()}`;

export const formatStayRange = (checkIn: string, checkOut: string): string =>
  `${formatDayMonth(checkIn)}${RANGE_SEPARATOR}${formatDayMonth(checkOut)} ${toUtcDate(checkOut).getUTCFullYear()}`;

export const formatDayMonthTime = (isoInstant: string): string => {
  const parts = Object.fromEntries(
    INSTANT_FORMAT.formatToParts(new Date(isoInstant)).map(({ type, value }) => [type, value]),
  );
  return `${parts.day} ${MONTH_NAMES[Number(parts.month) - 1]}, ${parts.hour}:${parts.minute}`;
};
