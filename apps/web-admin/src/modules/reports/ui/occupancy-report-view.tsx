'use client';

import type { ReportViewProps } from '../types/report-ui-props';

import { useOccupancyReport } from '../model/use-occupancy-report';
import { OccupancyReportBody } from './occupancy-report-body';
import { ReportFrame } from './report-frame';

export const OccupancyReportView = ({ heading }: ReportViewProps) => {
  const { state, actions } = useOccupancyReport();

  return (
    <ReportFrame heading={heading} state={state} actions={actions}>
      {(report) => <OccupancyReportBody report={report} isRefreshing={state.isRefreshing} />}
    </ReportFrame>
  );
};
