'use client';

import type { ChartConfig } from '@/shared/ui/chart';

import type { BarChartTooltipItem, PopularityChartProps } from '../types/report-ui-props';

import { Cell } from 'recharts';

import { ROOM_CATEGORY_LABELS } from '@/shared/config';

import { CHART_COLOR_COUNT, MIN_POPULARITY_AXIS_MAX } from '../config/report-rules';
import { REPORTS_COPY } from '../config/reports-copy';
import { BarReportChart } from './bar-report-chart';

const { popularity: copy } = REPORTS_COPY;

const CHART_CONFIG = {
  bookings: { label: copy.bookingsLabel, color: 'var(--chart-1)' },
} satisfies ChartConfig;

const pickCategoryColor = (index: number): string =>
  `var(--chart-${(index % CHART_COLOR_COUNT) + 1})`;

const getTooltipRow = (value: unknown, item: BarChartTooltipItem) => ({
  color: item.payload?.fill,
  value: String(value),
});

export const PopularityChart = ({ rows, isRefreshing }: PopularityChartProps) => {
  const data = rows.map((row, index) => ({
    category: ROOM_CATEGORY_LABELS[row.category],
    bookings: row.bookings,
    fill: pickCategoryColor(index),
  }));

  return (
    <BarReportChart
      card={{
        title: copy.chartTitle,
        description: copy.chartDescription,
        ariaLabel: copy.chartLabel,
        isRefreshing,
        emptyMessage: rows.every((row) => row.bookings === 0 && row.nights === 0)
          ? copy.empty
          : undefined,
      }}
      series={{ data, categoryKey: 'category', valueKey: 'bookings', label: copy.bookingsLabel }}
      axis={{ minMax: MIN_POPULARITY_AXIS_MAX }}
      config={CHART_CONFIG}
      getTooltipRow={getTooltipRow}
    >
      {data.map((entry) => (
        <Cell key={entry.category} fill={entry.fill} />
      ))}
    </BarReportChart>
  );
};
