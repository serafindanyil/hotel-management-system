import { RegularClientsReportView } from '@/modules/reports';

import { REPORTS_PAGE_COPY } from '../config/reports-page-copy';
import { ReportPageFrame } from './report-page-frame';

const HEADING = REPORTS_PAGE_COPY.regularClients;

export const RegularClientsReportPage = () => (
  <ReportPageFrame heading={HEADING}>
    <RegularClientsReportView heading={HEADING} />
  </ReportPageFrame>
);
