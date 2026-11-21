'use client';

import type { ChartConfig } from '@/shared/ui/chart';

import type { RevenueChartProps } from '../types/report-ui-props';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';

import { cn, KOPIYKAS_PER_UAH } from '@/shared/lib';
// Imported from the file, not the shared/ui barrel, so Recharts stays out of pages that use the barrel.
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/shared/ui/chart';

import {
  BAR_RADIUS,
  CHART_HEIGHT_CLASS,
  CHART_MARGIN,
  CHART_TICK_MARGIN,
  MIN_REVENUE_AXIS_MAX_UAH,
  REVENUE_AXIS_WIDTH,
} from '../config/report-rules';
import { REPORTS_COPY } from '../config/reports-copy';
import { formatMonthName } from '../lib/format-month-name';

const CHART_CONFIG = {
  revenue: { label: REPORTS_COPY.revenue.seriesLabel, color: 'var(--chart-3)' },
} satisfies ChartConfig;

export const RevenueChart = ({ months }: RevenueChartProps) => {
  const data = months.map((entry) => ({
    month: formatMonthName(entry.month),
    revenue: entry.revenue.amountMinor / KOPIYKAS_PER_UAH,
  }));

  return (
    <ChartContainer
      config={CHART_CONFIG}
      role="img"
      aria-label={REPORTS_COPY.revenue.chartLabel}
      className={cn(CHART_HEIGHT_CLASS, 'w-full')}
    >
      <BarChart data={data} margin={CHART_MARGIN}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickMargin={CHART_TICK_MARGIN} />
        <YAxis
          allowDecimals={false}
          domain={[0, (max: number) => Math.max(max, MIN_REVENUE_AXIS_MAX_UAH)]}
          width={REVENUE_AXIS_WIDTH}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="revenue" fill="var(--color-revenue)" radius={BAR_RADIUS} />
      </BarChart>
    </ChartContainer>
  );
};
