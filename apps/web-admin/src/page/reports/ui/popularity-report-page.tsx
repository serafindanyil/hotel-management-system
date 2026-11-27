import { PopularityReportView } from '@/modules/reports';

import { REPORTS_PAGE_COPY } from '../config/reports-page-copy';
import { ReportPageFrame } from './report-page-frame';

const HEADING = REPORTS_PAGE_COPY.popularity;

export const PopularityReportPage = () => (
  <ReportPageFrame heading={HEADING}>
    <PopularityReportView heading={HEADING} />
  </ReportPageFrame>
);
