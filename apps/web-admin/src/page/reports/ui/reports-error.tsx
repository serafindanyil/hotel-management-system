import { reloadPage } from '@/shared/lib';
import { ErrorState, PageHeader } from '@/shared/ui';

import { REPORTS_PAGE_COPY } from '../config/reports-page-copy';

export const ReportsError = () => (
  <>
    <PageHeader title={REPORTS_PAGE_COPY.title} description={REPORTS_PAGE_COPY.description} />
    <ErrorState
      message={REPORTS_PAGE_COPY.errorMessage}
      retryLabel={REPORTS_PAGE_COPY.reload}
      onRetry={reloadPage}
    />
  </>
);
