import type { MonthLimits, ViewedMonth } from '@/shared/ui';
import type { ExtendRange } from '../types/extend-booking';

import { useState } from 'react';

import { isMonthBefore, shiftViewedMonth, toViewedMonth } from '@/shared/ui';

export const useExtendMonth = ({ min, max }: ExtendRange) => {
  const firstMonth = toViewedMonth(min);
  const lastMonth = toViewedMonth(max);
  const monthLimits: MonthLimits = { first: firstMonth, last: lastMonth };
  const [viewedMonth, setViewedMonth] = useState<ViewedMonth>(firstMonth);

  const handleMonthShift = (delta: number): void =>
    setViewedMonth((previous) => shiftViewedMonth(previous, delta));

  const resetMonth = (): void => setViewedMonth(firstMonth);

  return {
    viewedMonth,
    monthLimits,
    isPreviousDisabled: !isMonthBefore(firstMonth, viewedMonth),
    isNextDisabled: !isMonthBefore(viewedMonth, lastMonth),
    handleMonthShift,
    resetMonth,
  };
};
