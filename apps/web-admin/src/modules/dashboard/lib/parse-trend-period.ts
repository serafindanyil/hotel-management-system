import type { TrendPeriod } from '../types/dashboard-types';

import { TREND_PERIODS } from '../config/dashboard-rules';

export const parseTrendPeriod = (value: string): TrendPeriod | undefined =>
  TREND_PERIODS.find((days) => String(days) === value);
