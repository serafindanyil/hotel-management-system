import type { ReportsLayoutProps } from '../types/reports-layout-props';

import { ReportTabs } from '@/modules/reports';

import { REPORTS_PAGE_COPY } from '../config/reports-page-copy';

export const ReportsLayout = ({ children }: ReportsLayoutProps) => (
  <>
    <h1 className="text-2xl font-semibold">{REPORTS_PAGE_COPY.title}</h1>
    <ReportTabs />
    {children}
  </>
);
