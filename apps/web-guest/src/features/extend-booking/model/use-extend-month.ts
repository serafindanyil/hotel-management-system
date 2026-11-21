import type { ViewedMonth } from '@/shared/ui';
import type { ExtendRange } from '../types/extend-booking';

import { useState } from 'react';

import { isMonthBefore, shiftViewedMonth, toViewedMonth } from '@/shared/ui';

export const useExtendMonth = ({ min, max }: ExtendRange) => {
  const [viewedMonth, setViewedMonth] = useState<ViewedMonth>(() => toViewedMonth(min));

  const handleMonthShift = (delta: number): void =>
    setViewedMonth((previous) => shiftViewedMonth(previous, delta));

  const resetMonth = (): void => setViewedMonth(toViewedMonth(min));

  return {
    viewedMonth,
    isPreviousDisabled: !isMonthBefore(toViewedMonth(min), viewedMonth),
    isNextDisabled: !isMonthBefore(viewedMonth, toViewedMonth(max)),
    handleMonthShift,
    resetMonth,
  };
};
