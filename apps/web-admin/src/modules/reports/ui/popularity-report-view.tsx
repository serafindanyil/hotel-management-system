'use client';

import dynamic from 'next/dynamic';

import type { ReportViewProps } from '../types/report-ui-props';

import { ChartCard, SectionCard } from '@/shared/ui';

import { REPORTS_COPY } from '../config/reports-copy';
import { usePopularityReport } from '../model/use-popularity-report';
import { PopularityTable } from './popularity-table';
import { ReportFrame } from './report-frame';

const { popularity: copy } = REPORTS_COPY;

const PopularityChart = dynamic(
  () => import('./popularity-chart').then((module) => module.PopularityChart),
  {
    ssr: false,
    loading: () => (
      <ChartCard title={copy.chartTitle} description={copy.chartDescription} isLoading />
    ),
  },
);

export const PopularityReportView = ({ heading }: ReportViewProps) => {
  const { state, actions } = usePopularityReport();

  return (
    <ReportFrame heading={heading} state={state} actions={actions}>
      {(rows) => (
        <>
          <PopularityChart rows={rows} isRefreshing={state.isRefreshing} />
          <SectionCard title={copy.tableHeading}>
            <PopularityTable rows={rows} />
          </SectionCard>
        </>
      )}
    </ReportFrame>
  );
};
