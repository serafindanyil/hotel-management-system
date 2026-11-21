'use client';

import dynamic from 'next/dynamic';

import { REPORTS_COPY } from '../config/reports-copy';
import { usePopularityReport } from '../model/use-popularity-report';
import { ChartPlaceholder } from './chart-placeholder';
import { PopularityTable } from './popularity-table';
import { ReportFrame } from './report-frame';
import { ReportSection } from './report-section';

const PopularityChart = dynamic(
  () => import('./popularity-chart').then((module) => module.PopularityChart),
  { ssr: false, loading: () => <ChartPlaceholder /> },
);

const { popularity: copy } = REPORTS_COPY;

export const PopularityReportView = () => {
  const { state, actions } = usePopularityReport();

  return (
    <ReportFrame state={state} actions={actions}>
      {(rows) => (
        <>
          {rows.every((row) => row.bookings === 0 && row.nights === 0) && (
            <p className="text-muted-foreground">{copy.empty}</p>
          )}
          <ReportSection heading={copy.chartHeading}>
            <PopularityChart rows={rows} />
          </ReportSection>
          <ReportSection heading={copy.tableHeading}>
            <PopularityTable rows={rows} />
          </ReportSection>
        </>
      )}
    </ReportFrame>
  );
};
