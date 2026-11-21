import { Suspense } from 'react';

import { REPORTS_COPY, RegularClientsReportView } from '@/modules/reports';
import { LoadingState } from '@/shared/ui';

export const RegularClientsReportPage = () => (
  <Suspense fallback={<LoadingState label={REPORTS_COPY.loading} />}>
    <RegularClientsReportView />
  </Suspense>
);
