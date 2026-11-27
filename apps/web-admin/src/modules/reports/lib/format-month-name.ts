import { MONTH_LABEL_LOCALE } from '../config/report-rules';

const MONTH_FORMAT = new Intl.DateTimeFormat(MONTH_LABEL_LOCALE, {
  month: 'short',
  timeZone: 'UTC',
});

const MONTH_LONG_FORMAT = new Intl.DateTimeFormat(MONTH_LABEL_LOCALE, {
  month: 'long',
  timeZone: 'UTC',
});

const REFERENCE_YEAR = 2000;

const toReferenceDate = (month: number): Date => new Date(Date.UTC(REFERENCE_YEAR, month - 1, 1));

export const formatMonthName = (month: number): string =>
  MONTH_FORMAT.format(toReferenceDate(month));

export const formatMonthLongName = (month: number): string =>
  MONTH_LONG_FORMAT.format(toReferenceDate(month));
