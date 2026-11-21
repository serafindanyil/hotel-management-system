import type { ViewedMonth } from '../types/calendar';

import { countMonthsBetween } from './viewed-month';

// Dates here are read by their local calendar parts on purpose, so the browser's time zone never moves a day.
const PAD_LENGTH = 2;

const pad = (value: number): string => String(value).padStart(PAD_LENGTH, '0');

export const localDateToIso = (date: Date): string =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const viewedMonthToDate = ({ year, month }: ViewedMonth): Date => new Date(year, month, 1);

export const localDateToViewedMonth = (date: Date): ViewedMonth => ({
  year: date.getFullYear(),
  month: date.getMonth(),
});

export const countMonthsToDate = (viewedMonth: ViewedMonth, date: Date): number =>
  countMonthsBetween(viewedMonth, localDateToViewedMonth(date));
