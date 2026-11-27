'use client';

import type { BarReportChartProps } from '../types/report-ui-props';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';

import { CHART_MARGIN, CHART_TICK_MARGIN } from '@/shared/config';
import { ChartCard } from '@/shared/ui/chart-card';
import { ChartTooltipRow } from '@/shared/ui/chart-tooltip-row';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/shared/ui/chart';

import { BAR_RADIUS } from '../config/report-rules';

export const BarReportChart = ({
  card,
  series,
  axis,
  config,
  getTooltipRow,
  children,
}: BarReportChartProps) => (
  <ChartCard
    title={card.title}
    description={card.description}
    isLoading={card.isRefreshing}
    emptyMessage={card.emptyMessage}
  >
    <ChartContainer
      config={config}
      role="img"
      aria-label={card.ariaLabel}
      className="aspect-auto h-full w-full"
    >
      <BarChart data={series.data} margin={CHART_MARGIN}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey={series.categoryKey}
          axisLine={false}
          tickLine={false}
          tickMargin={CHART_TICK_MARGIN}
          tickFormatter={axis.formatTick}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          allowDecimals={false}
          domain={[0, (max: number) => Math.max(max, axis.minMax)]}
          width={axis.width}
        />
        <ChartTooltip
          cursor={false}
          content={
            <ChartTooltipContent
              indicator="dot"
              formatter={(value, name, item) => {
                const row = getTooltipRow(value, item);
                return <ChartTooltipRow color={row.color} label={String(name)} value={row.value} />;
              }}
            />
          }
        />
        <Bar dataKey={series.valueKey} name={series.label} fill={series.fill} radius={BAR_RADIUS}>
          {children}
        </Bar>
      </BarChart>
    </ChartContainer>
  </ChartCard>
);
