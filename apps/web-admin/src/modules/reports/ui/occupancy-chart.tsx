import type { OccupancyChartProps } from '../types/report-ui-props';

import { toRatePoints } from '@/shared/lib';
import { ChartCard } from '@/shared/ui/chart-card';
import { RateAreaChart } from '@/shared/ui/rate-area-chart';

import { REPORTS_COPY } from '../config/reports-copy';

const { occupancy: copy } = REPORTS_COPY;

export const OccupancyChart = ({ days, isRefreshing, isEmpty }: OccupancyChartProps) => (
  <ChartCard
    title={copy.chartTitle}
    description={copy.chartDescription}
    isLoading={isRefreshing}
    emptyMessage={isEmpty ? copy.empty : undefined}
  >
    <RateAreaChart
      points={toRatePoints(days)}
      seriesLabel={copy.seriesLabel}
      ariaLabel={copy.chartLabel}
    />
  </ChartCard>
);
