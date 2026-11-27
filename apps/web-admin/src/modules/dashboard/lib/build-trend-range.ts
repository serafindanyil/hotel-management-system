import type { DateRange } from '../types/dashboard-types';

import { addDays } from '@/shared/lib';

export const buildTrendRange = (today: string, days: number): DateRange => ({
  from: addDays(today, 1 - days),
  to: today,
});
