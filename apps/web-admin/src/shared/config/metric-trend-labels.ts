import type { MetricTrend } from '@/shared/lib';

export const METRIC_TREND_LABELS: Record<MetricTrend, string> = {
  up: 'Up',
  down: 'Down',
  flat: 'No change',
};
