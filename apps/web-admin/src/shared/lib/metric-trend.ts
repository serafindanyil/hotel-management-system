const PERCENT_MULTIPLIER = 100;
const PERCENT_PRECISION = 0;

export type MetricTrend = 'up' | 'down' | 'flat';

export const getMetricTrend = (currentValue: number, previousValue: number): MetricTrend => {
  if (currentValue > previousValue) return 'up';
  if (currentValue < previousValue) return 'down';
  return 'flat';
};

export const getMetricTrendPercent = (currentValue: number, previousValue: number) => {
  if (previousValue === 0) return currentValue > 0 ? PERCENT_MULTIPLIER : 0;

  return Number(
    (((currentValue - previousValue) / previousValue) * PERCENT_MULTIPLIER).toFixed(
      PERCENT_PRECISION,
    ),
  );
};

export const formatMetricTrendPercent = (trendPercent: number) => {
  const prefix = trendPercent > 0 ? '+' : '';

  return `${prefix}${trendPercent}%`;
};
