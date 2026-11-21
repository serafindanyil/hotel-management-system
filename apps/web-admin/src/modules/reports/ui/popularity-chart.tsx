'use client';

import type { ChartConfig } from '@/shared/ui/chart';

import type { PopularityChartProps } from '../types/report-ui-props';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';

import { ROOM_CATEGORY_LABELS } from '@/shared/config';
import { cn } from '@/shared/lib';
// Imported from the file, not the shared/ui barrel, so Recharts stays out of pages that use the barrel.
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from '@/shared/ui/chart';

import {
  BAR_RADIUS,
  CHART_HEIGHT_CLASS,
  CHART_MARGIN,
  CHART_TICK_MARGIN,
  MIN_POPULARITY_AXIS_MAX,
} from '../config/report-rules';
import { REPORTS_COPY } from '../config/reports-copy';

const CHART_CONFIG = {
  bookings: { label: REPORTS_COPY.popularity.bookingsLabel, color: 'var(--chart-2)' },
  nights: { label: REPORTS_COPY.popularity.nightsLabel, color: 'var(--chart-4)' },
} satisfies ChartConfig;

export const PopularityChart = ({ rows }: PopularityChartProps) => {
  const data = rows.map((row) => ({
    category: ROOM_CATEGORY_LABELS[row.category],
    bookings: row.bookings,
    nights: row.nights,
  }));

  return (
    <ChartContainer
      config={CHART_CONFIG}
      role="img"
      aria-label={REPORTS_COPY.popularity.chartLabel}
      className={cn(CHART_HEIGHT_CLASS, 'w-full')}
    >
      <BarChart data={data} margin={CHART_MARGIN}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="category" tickMargin={CHART_TICK_MARGIN} />
        <YAxis
          allowDecimals={false}
          domain={[0, (max: number) => Math.max(max, MIN_POPULARITY_AXIS_MAX)]}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar dataKey="bookings" fill="var(--color-bookings)" radius={BAR_RADIUS} />
        <Bar dataKey="nights" fill="var(--color-nights)" radius={BAR_RADIUS} />
      </BarChart>
    </ChartContainer>
  );
};
