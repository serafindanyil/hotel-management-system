const WEEKDAY_NAME_FORMAT = new Intl.DateTimeFormat('en-GB', { weekday: 'narrow' });

export const formatWeekdayName = (date: Date): string => WEEKDAY_NAME_FORMAT.format(date);
