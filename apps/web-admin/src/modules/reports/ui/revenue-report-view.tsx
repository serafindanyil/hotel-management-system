'use client';

import dynamic from 'next/dynamic';

import { REPORTS_COPY } from '../config/reports-copy';
import { useRevenueReport } from '../model/use-revenue-report';
import { ChartPlaceholder } from './chart-placeholder';
import { ReportSection } from './report-section';
import { ReportStatusFrame } from './report-status-frame';
import { RevenueTable } from './revenue-table';
import { RevenueYearPicker } from './revenue-year-picker';

const RevenueChart = dynamic(
  () => import('./revenue-chart').then((module) => module.RevenueChart),
  {
    ssr: false,
    loading: () => <ChartPlaceholder />,
  },
);

const { revenue: copy } = REPORTS_COPY;

export const RevenueReportView = () => {
  const { state, actions } = useRevenueReport();

  return (
    <ReportStatusFrame
      state={state}
      onRetry={actions.retry}
      toolbar={<RevenueYearPicker year={state.year} onChange={actions.changeYear} />}
    >
      {(months) => (
        <>
          {months.every((entry) => entry.revenue.amountMinor === 0) && (
            <p className="text-muted-foreground">{copy.empty}</p>
          )}
          <ReportSection heading={copy.chartHeading}>
            <RevenueChart months={months} />
          </ReportSection>
          <ReportSection heading={copy.tableHeading}>
            <RevenueTable months={months} />
          </ReportSection>
        </>
      )}
    </ReportStatusFrame>
  );
};
