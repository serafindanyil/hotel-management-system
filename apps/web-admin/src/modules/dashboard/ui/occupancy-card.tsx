import { formatRate } from '@/shared/lib';
import { DashboardMetricCard } from '@/shared/ui';

import { DASHBOARD_COPY } from '../config/dashboard-copy';
import { computeRateChange } from '../lib/compute-rate-change';
import { useMonthOccupancy } from '../model/use-month-occupancy';
import { MetricCardSlot } from './metric-card-slot';

const { occupancy: copy } = DASHBOARD_COPY;

export const OccupancyCard = () => {
  const { status, rates } = useMonthOccupancy();

  return (
    <MetricCardSlot
      card="occupancy"
      description={copy.description}
      message={copy.errorTitle}
      status={status}
    >
      <DashboardMetricCard
        description={copy.description}
        value={rates === undefined ? '' : formatRate(rates.thisRate)}
        change={rates === undefined ? undefined : computeRateChange(rates.thisRate, rates.lastRate)}
        footerDescription={copy.footer}
        isLoading={status.isLoading}
      />
    </MetricCardSlot>
  );
};
