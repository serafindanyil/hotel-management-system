'use client';

import { RateAreaChart } from '@/shared/ui/rate-area-chart';
import { ChartCard, ErrorState } from '@/shared/ui';

import { DASHBOARD_COPY } from '../config/dashboard-copy';
import { useOccupancyTrend } from '../model/use-occupancy-trend';
import { TrendPeriodSwitch } from './trend-period-switch';

const { trend: copy } = DASHBOARD_COPY;

export const TrendCard = () => {
  const { state, actions } = useOccupancyTrend();
  const { status, points, days, isRefreshing } = state;

  return (
    <ChartCard
      title={copy.title}
      description={copy.description}
      action={<TrendPeriodSwitch days={days} onChange={actions.changeDays} />}
      isLoading={status.isLoading || isRefreshing}
    >
      {points === undefined ? (
        status.hasFailed && (
          <ErrorState
            message={copy.errorTitle}
            retryLabel={DASHBOARD_COPY.retry}
            onRetry={status.retry}
          />
        )
      ) : (
        <RateAreaChart points={points} seriesLabel={copy.seriesLabel} ariaLabel={copy.chartLabel} />
      )}
    </ChartCard>
  );
};
