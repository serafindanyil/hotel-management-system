'use client';

import type { RateAreaChartProps } from '@/shared/types';

import { useId } from 'react';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts';

import {
  CHART_MARGIN,
  CHART_MIN_TICK_GAP,
  CHART_TICK_MARGIN,
  GRADIENT_BOTTOM_OPACITY,
  GRADIENT_TOP_OPACITY,
  PERCENT_AXIS_WIDTH,
} from '@/shared/config';
import { formatDayLabel, formatDayLong, PERCENT_FACTOR } from '@/shared/lib';

import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from './chart';
import { ChartTooltipRow } from './chart-tooltip-row';

const GRADIENT_ID_PREFIX = 'fillRate';
const GRADIENT_TOP_OFFSET = '5%';
const GRADIENT_BOTTOM_OFFSET = '95%';
const PERCENT_SUFFIX = ' %';

export const RateAreaChart = ({ points, seriesLabel, ariaLabel }: RateAreaChartProps) => {
  const gradientId = `${GRADIENT_ID_PREFIX}${useId().replaceAll(':', '')}`;
  const config = { rate: { label: seriesLabel, color: 'var(--chart-1)' } } satisfies ChartConfig;

  return (
    <ChartContainer
      config={config}
      role="img"
      aria-label={ariaLabel}
      className="aspect-auto h-full w-full"
    >
      <AreaChart data={points} margin={CHART_MARGIN}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop
              offset={GRADIENT_TOP_OFFSET}
              stopColor="var(--color-rate)"
              stopOpacity={GRADIENT_TOP_OPACITY}
            />
            <stop
              offset={GRADIENT_BOTTOM_OFFSET}
              stopColor="var(--color-rate)"
              stopOpacity={GRADIENT_BOTTOM_OPACITY}
            />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="date"
          axisLine={false}
          tickLine={false}
          tickMargin={CHART_TICK_MARGIN}
          minTickGap={CHART_MIN_TICK_GAP}
          tickFormatter={formatDayLabel}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          domain={[0, PERCENT_FACTOR]}
          tickFormatter={(value: number) => `${value}${PERCENT_SUFFIX}`}
          width={PERCENT_AXIS_WIDTH}
        />
        <ChartTooltip
          cursor={false}
          content={
            <ChartTooltipContent
              indicator="dot"
              labelFormatter={(value) => formatDayLong(String(value))}
              formatter={(value, name, item) => (
                <ChartTooltipRow
                  color={item.color}
                  label={String(name)}
                  value={`${Number(value)}${PERCENT_SUFFIX}`}
                />
              )}
            />
          }
        />
        <Area
          dataKey="rate"
          name={seriesLabel}
          type="monotone"
          fill={`url(#${gradientId})`}
          stroke="var(--color-rate)"
        />
      </AreaChart>
    </ChartContainer>
  );
};
