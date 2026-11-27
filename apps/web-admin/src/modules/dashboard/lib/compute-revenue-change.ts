import type { MetricChange } from '@/shared/types';

import { formatMetricTrendPercent, getMetricTrend, getMetricTrendPercent } from '@/shared/lib';

import { DASHBOARD_COPY } from '../config/dashboard-copy';

export const computeRevenueChange = (thisMinor: number, lastMinor: number): MetricChange => {
  if (lastMinor === 0) return { trend: 'flat', label: DASHBOARD_COPY.noChange };

  const percent = getMetricTrendPercent(thisMinor, lastMinor);

  return { trend: getMetricTrend(percent, 0), label: formatMetricTrendPercent(percent) };
};
