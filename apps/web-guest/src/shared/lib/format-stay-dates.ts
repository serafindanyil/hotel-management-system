const DAY_MONTH_FORMAT = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  timeZone: 'UTC',
});

const WEEKDAY_DAY_MONTH_FORMAT = new Intl.DateTimeFormat('en-GB', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  timeZone: 'UTC',
});

const RANGE_SEPARATOR = ' – ';
const DATE_TIME_SEPARATOR = 'T';

const toUtcDate = (isoDate: string): Date => new Date(`${isoDate}T00:00:00Z`);

export const formatDayMonth = (isoDate: string): string => DAY_MONTH_FORMAT.format(toUtcDate(isoDate));

export const formatWeekdayDate = (isoDate: string): string =>
  WEEKDAY_DAY_MONTH_FORMAT.format(toUtcDate(isoDate));

export const formatStayRange = (checkIn: string, checkOut: string): string =>
  `${formatDayMonth(checkIn)}${RANGE_SEPARATOR}${formatDayMonth(checkOut)} ${toUtcDate(checkOut).getUTCFullYear()}`;

export const formatDayMonthTime = (isoDateTime: string): string => {
  const [datePart, timePart = ''] = isoDateTime.split(DATE_TIME_SEPARATOR);
  return `${formatDayMonth(datePart)}, ${timePart}`;
};
