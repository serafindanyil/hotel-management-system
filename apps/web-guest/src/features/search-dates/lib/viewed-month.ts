import type { ViewedMonth } from '@/shared/ui';
import type { DateStep } from '../types/date-range-picker';
import type { SearchDates } from '../types/search-dates';

import { isMonthBefore, toViewedMonth } from '@/shared/ui';

import { LAST_YEAR_OFFSET } from '../config/date-range-picker-config';

const LAST_MONTH_INDEX = 11;

export const resolveLastMonth = (todayMonth: ViewedMonth): ViewedMonth => ({
  year: todayMonth.year + LAST_YEAR_OFFSET,
  month: LAST_MONTH_INDEX,
});

export const isLastViewableMonth = (viewedMonth: ViewedMonth, todayMonth: ViewedMonth): boolean =>
  !isMonthBefore(viewedMonth, resolveLastMonth(todayMonth));

export const resolveViewedMonth = (
  dates: SearchDates,
  step: DateStep,
  todayIso: string,
): ViewedMonth => {
  const ownDate = dates[step];
  const otherDate = step === 'checkIn' ? dates.checkOut : dates.checkIn;
  const todayMonth = toViewedMonth(todayIso);
  const candidate = toViewedMonth(ownDate || otherDate || todayIso);
  const lastMonth = resolveLastMonth(todayMonth);
  if (isMonthBefore(candidate, todayMonth)) return todayMonth;
  return isMonthBefore(lastMonth, candidate) ? lastMonth : candidate;
};
