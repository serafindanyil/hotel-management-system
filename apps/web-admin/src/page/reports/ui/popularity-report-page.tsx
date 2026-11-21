import { Suspense } from 'react';

import { PopularityReportView, REPORTS_COPY } from '@/modules/reports';
import { LoadingState } from '@/shared/ui';

export const PopularityReportPage = () => (
  <Suspense fallback={<LoadingState label={REPORTS_COPY.loading} />}>
    <PopularityReportView />
  </Suspense>
);
