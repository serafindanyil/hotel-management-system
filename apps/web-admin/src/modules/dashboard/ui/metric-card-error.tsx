import type { MetricCardErrorProps } from '../types/dashboard-ui-props';

import { Card, CardContent, CardDescription, CardHeader, ErrorState } from '@/shared/ui';

import { DASHBOARD_COPY } from '../config/dashboard-copy';
import { DashboardCardSlot } from './dashboard-card-slot';

export const MetricCardError = ({ card, description, message, onRetry }: MetricCardErrorProps) => (
  <DashboardCardSlot card={card}>
    <Card className="@container/card">
      <CardHeader>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ErrorState message={message} retryLabel={DASHBOARD_COPY.retry} onRetry={onRetry} />
      </CardContent>
    </Card>
  </DashboardCardSlot>
);
