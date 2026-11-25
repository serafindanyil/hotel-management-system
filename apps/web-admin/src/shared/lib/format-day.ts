const DAY_LOCALE = 'en-GB';

const DAY_LABEL_FORMAT = new Intl.DateTimeFormat(DAY_LOCALE, {
  day: 'numeric',
  month: 'short',
  timeZone: 'UTC',
});

const DAY_LONG_FORMAT = new Intl.DateTimeFormat(DAY_LOCALE, {
  dateStyle: 'medium',
  timeZone: 'UTC',
});

const formatDay = (format: Intl.DateTimeFormat, date: string): string => {
  const parsed = new Date(`${date}T00:00:00Z`);
  return Number.isNaN(parsed.getTime()) ? date : format.format(parsed);
};

export const formatDayLabel = (date: string): string => formatDay(DAY_LABEL_FORMAT, date);

export const formatDayLong = (date: string): string => formatDay(DAY_LONG_FORMAT, date);
