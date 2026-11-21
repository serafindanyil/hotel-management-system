import { MONTH_LABEL_LOCALE } from '../config/report-rules';

const MONTH_FORMAT = new Intl.DateTimeFormat(MONTH_LABEL_LOCALE, {
  month: 'short',
  timeZone: 'UTC',
});

const REFERENCE_YEAR = 2000;

export const formatMonthName = (month: number): string =>
  MONTH_FORMAT.format(new Date(Date.UTC(REFERENCE_YEAR, month - 1, 1)));
