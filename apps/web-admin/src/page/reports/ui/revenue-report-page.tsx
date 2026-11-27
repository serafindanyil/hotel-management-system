import { RevenueReportView } from '@/modules/reports';

import { REPORTS_PAGE_COPY } from '../config/reports-page-copy';
import { ReportPageFrame } from './report-page-frame';

const HEADING = REPORTS_PAGE_COPY.revenue;

export const RevenueReportPage = () => (
  <ReportPageFrame heading={HEADING}>
    <RevenueReportView heading={HEADING} />
  </ReportPageFrame>
);
