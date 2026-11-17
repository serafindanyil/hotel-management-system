import type { SearchDates } from '../types/search-dates';
import type { DateStep, ViewedMonth } from '../types/date-range-picker';

import { LAST_YEAR_OFFSET } from '../config/date-range-picker-config';

const YEAR_END = 4;
const MONTH_START = 5;
const MONTH_END = 7;
const MONTHS_PER_YEAR = 12;

export const toViewedMonth = (isoDate: string): ViewedMonth => ({
  year: Number(isoDate.slice(0, YEAR_END)),
  month: Number(isoDate.slice(MONTH_START, MONTH_END)) - 1,
});

export const shiftViewedMonth = ({ year, month }: ViewedMonth, delta: number): ViewedMonth => {
  const shifted = new Date(Date.UTC(year, month + delta, 1));
  return { year: shifted.getUTCFullYear(), month: shifted.getUTCMonth() };
};

const toMonthIndex = ({ year, month }: ViewedMonth): number => year * MONTHS_PER_YEAR + month;

export const isPastMonth = (viewedMonth: ViewedMonth, todayMonth: ViewedMonth): boolean =>
  toMonthIndex(viewedMonth) < toMonthIndex(todayMonth);

export const isLastViewableMonth = (viewedMonth: ViewedMonth, todayMonth: ViewedMonth): boolean =>
  toMonthIndex(viewedMonth) >=
  toMonthIndex({ year: todayMonth.year + LAST_YEAR_OFFSET, month: MONTHS_PER_YEAR - 1 });

export const resolveViewedMonth = (
  dates: SearchDates,
  step: DateStep,
  todayIso: string,
): ViewedMonth => {
  const ownDate = dates[step];
  const otherDate = step === 'checkIn' ? dates.checkOut : dates.checkIn;
  const todayMonth = toViewedMonth(todayIso);
  const candidate = toViewedMonth(ownDate || otherDate || todayIso);
  return isPastMonth(candidate, todayMonth) ? todayMonth : candidate;
};
