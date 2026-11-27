import { OccupancyReportView } from '@/modules/reports';

import { REPORTS_PAGE_COPY } from '../config/reports-page-copy';
import { ReportPageFrame } from './report-page-frame';

const HEADING = REPORTS_PAGE_COPY.occupancy;

export const OccupancyReportPage = () => (
  <ReportPageFrame heading={HEADING}>
    <OccupancyReportView heading={HEADING} />
  </ReportPageFrame>
);
