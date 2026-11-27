import { ROUTES } from '@/shared/config';
import { DashboardMetricCard } from '@/shared/ui';

import { DASHBOARD_COPY } from '../config/dashboard-copy';
import { useTodayCounts } from '../model/use-today-counts';
import { MetricCardSlot } from './metric-card-slot';

const { counts: copy } = DASHBOARD_COPY;

export const CountCards = () => {
  const { status, counts } = useTodayCounts();

  return copy.cards.map(({ card, source, description, footer }) => (
    <MetricCardSlot
      key={card}
      card={card}
      description={description}
      message={copy.errorTitle}
      status={status}
    >
      <DashboardMetricCard
        description={description}
        value={counts?.[source] ?? 0}
        footerDescription={footer}
        href={ROUTES.frontDesk}
        isLoading={status.isLoading}
      />
    </MetricCardSlot>
  ));
};
