import type { MetricChange } from '@/shared/types';

import { getMetricTrend, rateToPercent } from '@/shared/lib';

import { DASHBOARD_COPY } from '../config/dashboard-copy';

export const computeRateChange = (thisRate: number, lastRate: number): MetricChange => {
  const points = rateToPercent(thisRate - lastRate);
  const sign = points > 0 ? '+' : '';

  return {
    trend: getMetricTrend(points, 0),
    label: `${sign}${points.toFixed(1)} ${DASHBOARD_COPY.occupancy.pointsSuffix}`,
  };
};
