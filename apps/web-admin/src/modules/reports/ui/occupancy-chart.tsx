'use client';

import type { ChartConfig } from '@/shared/ui/chart';

import type { OccupancyDaysProps } from '../types/report-ui-props';

import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';

import { cn } from '@/shared/lib';
// Imported from the file, not the shared/ui barrel, so Recharts stays out of pages that use the barrel.
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/shared/ui/chart';

import {
  CHART_HEIGHT_CLASS,
  CHART_MARGIN,
  CHART_MIN_TICK_GAP,
  CHART_TICK_MARGIN,
  LINE_STROKE_WIDTH,
  MAX_DAYS_WITH_DOTS,
  PERCENT_AXIS_WIDTH,
  PERCENT_FACTOR,
} from '../config/report-rules';
import { REPORTS_COPY } from '../config/reports-copy';
import { rateToPercent } from '../lib/rate-to-percent';

const CHART_CONFIG = {
  rate: { label: REPORTS_COPY.occupancy.seriesLabel, color: 'var(--chart-3)' },
} satisfies ChartConfig;

export const OccupancyChart = ({ days }: OccupancyDaysProps) => {
  const data = days.map((day) => ({ date: day.date, rate: rateToPercent(day.rate) }));

  return (
    <ChartContainer
      config={CHART_CONFIG}
      role="img"
      aria-label={REPORTS_COPY.occupancy.chartLabel}
      className={cn(CHART_HEIGHT_CLASS, 'w-full')}
    >
      <LineChart data={data} margin={CHART_MARGIN}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="date" tickMargin={CHART_TICK_MARGIN} minTickGap={CHART_MIN_TICK_GAP} />
        <YAxis
          domain={[0, PERCENT_FACTOR]}
          tickFormatter={(value: number) => `${value} %`}
          width={PERCENT_AXIS_WIDTH}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Line
          dataKey="rate"
          type="monotone"
          stroke="var(--color-rate)"
          strokeWidth={LINE_STROKE_WIDTH}
          dot={data.length <= MAX_DAYS_WITH_DOTS}
        />
      </LineChart>
    </ChartContainer>
  );
};
