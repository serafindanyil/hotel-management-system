import type {
  CategoryPopularityResponse,
  MonthlyRevenueResponse,
  OccupancyReportResponse,
  RegularClientResponse,
} from '@/shared/types';

export type ReportRange = { from: string; to: string };

export type ParamSource = { get: (name: string) => string | null };

export type OccupancyReport = OccupancyReportResponse;

export type OccupancyDay = OccupancyReportResponse['byDay'][number];

export type PopularityRow = CategoryPopularityResponse;

export type RevenueMonth = MonthlyRevenueResponse;

export type RegularClient = RegularClientResponse;

export type ReportStatus<TReport> = {
  report: TReport | undefined;
  isLoading: boolean;
  isRefreshing: boolean;
  hasFailed: boolean;
};

export type ReportState<TReport> = ReportStatus<TReport> & {
  range: ReportRange;
  rangeError: string | undefined;
};

export type RevenueState = ReportStatus<RevenueMonth[]> & { year: number };

export type RevenueActions = {
  changeYear: (year: number) => void;
  retry: () => void;
};

export type RegularClientsActions = { retry: () => void };

export type ReportActions = {
  applyRange: (from: string, to: string) => void;
  retry: () => void;
};
