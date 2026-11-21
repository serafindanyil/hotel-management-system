import { Suspense } from 'react';

import { OccupancyReportView, REPORTS_COPY } from '@/modules/reports';
import { LoadingState } from '@/shared/ui';

export const OccupancyReportPage = () => (
  <Suspense fallback={<LoadingState label={REPORTS_COPY.loading} />}>
    <OccupancyReportView />
  </Suspense>
);
