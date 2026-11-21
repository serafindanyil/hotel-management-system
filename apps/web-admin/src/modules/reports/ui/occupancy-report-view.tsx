'use client';

import { useOccupancyReport } from '../model/use-occupancy-report';
import { OccupancyReportBody } from './occupancy-report-body';
import { ReportFrame } from './report-frame';

export const OccupancyReportView = () => {
  const { state, actions } = useOccupancyReport();

  return (
    <ReportFrame state={state} actions={actions}>
      {(report) => <OccupancyReportBody report={report} />}
    </ReportFrame>
  );
};
