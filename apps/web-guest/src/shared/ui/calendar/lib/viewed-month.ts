import type { ViewedMonth } from '../types/calendar';

import { MONTHS_PER_YEAR } from '../config/calendar-config';

const YEAR_END = 4;
const MONTH_START = 5;
const MONTH_END = 7;

export const toViewedMonth = (isoDate: string): ViewedMonth => ({
  year: Number(isoDate.slice(0, YEAR_END)),
  month: Number(isoDate.slice(MONTH_START, MONTH_END)) - 1,
});

export const shiftViewedMonth = ({ year, month }: ViewedMonth, delta: number): ViewedMonth => {
  const shifted = new Date(Date.UTC(year, month + delta, 1));
  return { year: shifted.getUTCFullYear(), month: shifted.getUTCMonth() };
};

const toMonthIndex = ({ year, month }: ViewedMonth): number => year * MONTHS_PER_YEAR + month;

export const isMonthBefore = (month: ViewedMonth, other: ViewedMonth): boolean =>
  toMonthIndex(month) < toMonthIndex(other);

export const countMonthsBetween = (from: ViewedMonth, to: ViewedMonth): number =>
  toMonthIndex(to) - toMonthIndex(from);
