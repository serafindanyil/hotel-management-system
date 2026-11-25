import type { MetricTrend } from '@/shared/lib';

export type MetricChange = { trend: MetricTrend; label: string };

export type DashboardMetricCardProps = {
  description: string;
  value: number | string;
  footerDescription: string;
  change?: MetricChange;
  href?: string;
  isLoading?: boolean;
};

export type MetricChangeBadgeProps = { change: MetricChange; isLoading: boolean };

export type MetricTrendLineProps = { trend: MetricTrend; isLoading: boolean };
