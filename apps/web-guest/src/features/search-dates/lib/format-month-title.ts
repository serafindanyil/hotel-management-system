import type { ViewedMonth } from '../types/date-range-picker';

const MONTH_TITLE_FORMAT = new Intl.DateTimeFormat('en-GB', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export const formatMonthTitle = ({ year, month }: ViewedMonth): string =>
  MONTH_TITLE_FORMAT.format(new Date(Date.UTC(year, month, 1)));
