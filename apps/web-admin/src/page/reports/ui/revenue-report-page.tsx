import { Suspense } from 'react';

import { REPORTS_COPY, RevenueReportView } from '@/modules/reports';
import { LoadingState } from '@/shared/ui';

export const RevenueReportPage = () => (
  <Suspense fallback={<LoadingState label={REPORTS_COPY.loading} />}>
    <RevenueReportView />
  </Suspense>
);
