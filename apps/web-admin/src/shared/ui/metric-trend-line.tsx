import type { MetricTrendLineProps } from '@/shared/types';

import { METRIC_TREND_LABELS } from '@/shared/config';

import { METRIC_TREND_ICONS } from './metric-trend-icons';
import { Spinner } from './spinner';

export const MetricTrendLine = ({ trend, isLoading }: MetricTrendLineProps) => {
  const TrendIcon = METRIC_TREND_ICONS[trend];

  return (
    <p className="line-clamp-1 flex min-h-5 items-center gap-2 font-medium">
      {isLoading ? (
        <Spinner />
      ) : (
        <>
          {METRIC_TREND_LABELS[trend]}
          <TrendIcon aria-hidden className="size-4" />
        </>
      )}
    </p>
  );
};
