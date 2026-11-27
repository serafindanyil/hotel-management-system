import type { ChartConfig } from '@/shared/ui/chart';

import type { BarChartTooltipItem, RevenueChartProps } from '../types/report-ui-props';

import { formatMoney, KOPIYKAS_PER_UAH } from '@/shared/lib';

import {
  MIN_REVENUE_AXIS_MAX_UAH,
  MONTH_ABBREVIATION_LENGTH,
  REVENUE_AXIS_WIDTH,
} from '../config/report-rules';
import { REPORTS_COPY } from '../config/reports-copy';
import { formatMonthLongName } from '../lib/format-month-name';
import { BarReportChart } from './bar-report-chart';

const { revenue: copy } = REPORTS_COPY;

const CHART_CONFIG = {
  revenue: { label: copy.seriesLabel, color: 'var(--chart-2)' },
} satisfies ChartConfig;

const formatTick = (value: string): string => value.slice(0, MONTH_ABBREVIATION_LENGTH);

const getTooltipRow = (value: unknown, item: BarChartTooltipItem) => ({
  color: item.color,
  value: formatMoney(Math.round(Number(value) * KOPIYKAS_PER_UAH)),
});

export const RevenueChart = ({ months, isRefreshing }: RevenueChartProps) => {
  const data = months.map((entry) => ({
    month: formatMonthLongName(entry.month),
    revenue: entry.revenue.amountMinor / KOPIYKAS_PER_UAH,
  }));

  return (
    <BarReportChart
      card={{
        title: copy.chartTitle,
        description: copy.chartDescription,
        ariaLabel: copy.chartLabel,
        isRefreshing,
        emptyMessage: months.every((entry) => entry.revenue.amountMinor === 0)
          ? copy.empty
          : undefined,
      }}
      series={{
        data,
        categoryKey: 'month',
        valueKey: 'revenue',
        label: copy.seriesLabel,
        fill: 'var(--color-revenue)',
      }}
      axis={{ minMax: MIN_REVENUE_AXIS_MAX_UAH, width: REVENUE_AXIS_WIDTH, formatTick }}
      config={CHART_CONFIG}
      getTooltipRow={getTooltipRow}
    />
  );
};
