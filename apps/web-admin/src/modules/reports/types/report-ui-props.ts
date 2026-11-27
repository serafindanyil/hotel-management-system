import type { ReactNode } from 'react';

import type { PageHeading } from '@/shared/types';
import type { ChartConfig } from '@/shared/ui/chart';

import type {
  OccupancyReport,
  PopularityRow,
  RegularClient,
  ReportActions,
  ReportState,
  ReportStatus,
  RevenueMonth,
} from './report-types';

export type ReportViewProps = { heading: PageHeading };

export type ReportFrameProps<TReport> = ReportViewProps & {
  state: ReportState<TReport>;
  actions: ReportActions;
  children: (report: TReport) => ReactNode;
};

export type ReportStatusFrameProps<TReport> = ReportViewProps & {
  state: ReportStatus<TReport>;
  onRetry: () => void;
  toolbar?: ReactNode;
  children: (report: TReport) => ReactNode;
};

export type ReportRangeFormProps = {
  from: string;
  to: string;
  error: string | undefined;
  onApply: (from: string, to: string) => void;
};

export type ChartRefreshProps = { isRefreshing: boolean };

export type BarChartTooltipRow = { color: string | undefined; value: string };

export type BarChartTooltipItem = { color?: string; payload?: { fill?: string } };

export type BarReportCard = ChartRefreshProps & {
  emptyMessage?: string;
  title: string;
  description: string;
  ariaLabel: string;
};

export type BarReportSeries = {
  data: object[];
  categoryKey: string;
  valueKey: string;
  label: string;
  fill?: string;
};

export type BarReportAxis = {
  minMax: number;
  width?: number;
  formatTick?: (value: string) => string;
};

export type BarReportChartProps = {
  card: BarReportCard;
  series: BarReportSeries;
  axis: BarReportAxis;
  config: ChartConfig;
  getTooltipRow: (value: unknown, item: BarChartTooltipItem) => BarChartTooltipRow;
  children?: ReactNode;
};

export type PopularityChartProps = ChartRefreshProps & { rows: PopularityRow[] };

export type OccupancyFigureCardProps = {
  title: string;
  rate: number;
  held: number;
  offered: number;
};

export type OccupancyChartProps = ChartRefreshProps & {
  days: OccupancyReport['byDay'];
  isEmpty: boolean;
};

export type OccupancyDaysProps = { days: OccupancyReport['byDay'] };

export type PopularityTableProps = { rows: PopularityRow[] };

export type OccupancyReportBodyProps = ChartRefreshProps & { report: OccupancyReport };

export type RevenueChartProps = ChartRefreshProps & { months: RevenueMonth[] };

export type RevenueTableProps = { months: RevenueMonth[] };

export type RevenueYearPickerProps = { year: number; onChange: (year: number) => void };

export type RegularClientsTableProps = { clients: RegularClient[] };
