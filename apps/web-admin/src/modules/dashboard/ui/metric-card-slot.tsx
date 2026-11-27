import type { MetricCardSlotProps } from '../types/dashboard-ui-props';

import { DashboardCardSlot } from './dashboard-card-slot';
import { MetricCardError } from './metric-card-error';

export const MetricCardSlot = ({
  card,
  description,
  message,
  status,
  children,
}: MetricCardSlotProps) =>
  status.hasFailed ? (
    <MetricCardError
      card={card}
      description={description}
      message={message}
      onRetry={status.retry}
    />
  ) : (
    <DashboardCardSlot card={card}>{children}</DashboardCardSlot>
  );
