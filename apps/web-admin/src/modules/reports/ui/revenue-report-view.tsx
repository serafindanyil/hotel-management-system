'use client';

import dynamic from 'next/dynamic';

import type { ReportViewProps } from '../types/report-ui-props';

import { ChartCard, SectionCard } from '@/shared/ui';

import { REPORTS_COPY } from '../config/reports-copy';
import { useRevenueReport } from '../model/use-revenue-report';
import { ReportStatusFrame } from './report-status-frame';
import { RevenueTable } from './revenue-table';
import { RevenueYearPicker } from './revenue-year-picker';

const { revenue: copy } = REPORTS_COPY;

const RevenueChart = dynamic(
  () => import('./revenue-chart').then((module) => module.RevenueChart),
  {
    ssr: false,
    loading: () => (
      <ChartCard title={copy.chartTitle} description={copy.chartDescription} isLoading />
    ),
  },
);

export const RevenueReportView = ({ heading }: ReportViewProps) => {
  const { state, actions } = useRevenueReport();

  return (
    <ReportStatusFrame
      heading={heading}
      state={state}
      onRetry={actions.retry}
      toolbar={<RevenueYearPicker year={state.year} onChange={actions.changeYear} />}
    >
      {(months) => (
        <>
          <RevenueChart months={months} isRefreshing={state.isRefreshing} />
          <SectionCard title={copy.tableHeading}>
            <RevenueTable months={months} />
          </SectionCard>
        </>
      )}
    </ReportStatusFrame>
  );
};
