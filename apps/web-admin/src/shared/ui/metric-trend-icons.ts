import type { ComponentType } from 'react';
import type { MetricTrend } from '@/shared/lib';

import { Minus, TrendingDown, TrendingUp, type LucideProps } from 'lucide-react';

export const METRIC_TREND_ICONS: Record<MetricTrend, ComponentType<LucideProps>> = {
  up: TrendingUp,
  down: TrendingDown,
  flat: Minus,
};
