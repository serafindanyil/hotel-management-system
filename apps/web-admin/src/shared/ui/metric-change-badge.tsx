import type { MetricChangeBadgeProps } from '@/shared/types';

import { Badge } from './badge';
import { METRIC_TREND_ICONS } from './metric-trend-icons';
import { Spinner } from './spinner';

export const MetricChangeBadge = ({ change, isLoading }: MetricChangeBadgeProps) => {
  const TrendIcon = METRIC_TREND_ICONS[change.trend];

  return (
    <Badge variant="outline" className="justify-start">
      {isLoading ? (
        <Spinner />
      ) : (
        <>
          <TrendIcon aria-hidden />
          {change.label}
        </>
      )}
    </Badge>
  );
};
