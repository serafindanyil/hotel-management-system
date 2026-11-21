import type { ReactNode } from 'react';

import type {
  OccupancyReport,
  PopularityRow,
  RegularClient,
  ReportActions,
  ReportState,
  ReportStatus,
  RevenueMonth,
} from './report-types';

export type ReportFrameProps<TReport> = {
  state: ReportState<TReport>;
  actions: ReportActions;
  children: (report: TReport) => ReactNode;
};

export type ReportStatusFrameProps<TReport> = {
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

export type ReportSectionProps = { heading: string; children: ReactNode };

export type PopularityChartProps = { rows: PopularityRow[] };

export type OccupancyFigureCardProps = {
  title: string;
  rate: number;
  held: number;
  offered: number;
};

export type OccupancyDaysProps = { days: OccupancyReport['byDay'] };

export type PopularityTableProps = { rows: PopularityRow[] };

export type OccupancyReportBodyProps = { report: OccupancyReport };

export type RevenueChartProps = { months: RevenueMonth[] };

export type RevenueTableProps = { months: RevenueMonth[] };

export type RevenueYearPickerProps = { year: number; onChange: (year: number) => void };

export type RegularClientsTableProps = { clients: RegularClient[] };
