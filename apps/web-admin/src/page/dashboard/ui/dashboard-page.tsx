import { DashboardView } from '@/modules/dashboard';
import { PageHeader } from '@/shared/ui';

import { DASHBOARD_PAGE_COPY } from '../config/dashboard-page-copy';

export const DashboardPage = () => (
  <>
    <PageHeader title={DASHBOARD_PAGE_COPY.title} description={DASHBOARD_PAGE_COPY.description} />
    <DashboardView />
  </>
);
