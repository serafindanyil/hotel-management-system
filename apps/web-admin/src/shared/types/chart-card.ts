import type { ReactNode } from 'react';

export type ChartCardProps = {
  title: string;
  description: string;
  action?: ReactNode;
  isLoading?: boolean;
  emptyMessage?: string;
  children?: ReactNode;
};

export type ChartTooltipRowProps = { color: string | undefined; label: string; value: string };
