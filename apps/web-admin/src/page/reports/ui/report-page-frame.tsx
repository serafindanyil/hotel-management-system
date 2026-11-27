import type { ReportPageFrameProps } from '../types/report-page-frame-props';

import { Suspense } from 'react';

import { REPORTS_COPY } from '@/modules/reports';
import { LoadingState, PageHeader } from '@/shared/ui';

export const ReportPageFrame = ({ heading, children }: ReportPageFrameProps) => (
  <Suspense
    fallback={
      <>
        <PageHeader {...heading} />
        <LoadingState label={REPORTS_COPY.loading} />
      </>
    }
  >
    {children}
  </Suspense>
);
