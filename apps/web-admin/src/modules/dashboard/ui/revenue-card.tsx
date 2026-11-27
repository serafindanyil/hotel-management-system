import { formatMoney } from '@/shared/lib';
import { DashboardMetricCard } from '@/shared/ui';

import { DASHBOARD_COPY } from '../config/dashboard-copy';
import { computeRevenueChange } from '../lib/compute-revenue-change';
import { useMonthRevenue } from '../model/use-month-revenue';
import { MetricCardSlot } from './metric-card-slot';

const { revenue: copy } = DASHBOARD_COPY;

export const RevenueCard = () => {
  const { status, revenue } = useMonthRevenue();

  return (
    <MetricCardSlot
      card="revenue"
      description={copy.description}
      message={copy.errorTitle}
      status={status}
    >
      <DashboardMetricCard
        description={copy.description}
        value={revenue === undefined ? '' : formatMoney(revenue.thisMinor)}
        change={
          revenue === undefined
            ? undefined
            : computeRevenueChange(revenue.thisMinor, revenue.lastMinor)
        }
        footerDescription={copy.footer}
        isLoading={status.isLoading}
      />
    </MetricCardSlot>
  );
};
