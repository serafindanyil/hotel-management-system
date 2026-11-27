import type { ReactNode } from 'react';

import type { QueryStatus } from '@/shared/types';

import type { DashboardCardId, TrendPeriod } from './dashboard-types';

export type DashboardCardSlotProps = { card: DashboardCardId; children: ReactNode };

export type MetricCardErrorProps = {
  card: DashboardCardId;
  description: string;
  message: string;
  onRetry: () => void;
};

export type MetricCardSlotProps = {
  card: DashboardCardId;
  description: string;
  message: string;
  status: QueryStatus;
  children: ReactNode;
};

export type TrendPeriodSwitchProps = { days: TrendPeriod; onChange: (days: TrendPeriod) => void };
