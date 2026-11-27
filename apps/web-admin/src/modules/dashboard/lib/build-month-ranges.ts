import type { DateRange } from '../types/dashboard-types';

import { addDays, getMonthRange } from '@/shared/lib';

export const buildMonthRanges = (today: string): { current: DateRange; previous: DateRange } => {
  const current = getMonthRange(today);

  return { current, previous: getMonthRange(addDays(current.from, -1)) };
};
