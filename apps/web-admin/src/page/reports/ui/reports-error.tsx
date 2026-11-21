import { ErrorState } from '@/shared/ui';

import { REPORTS_PAGE_COPY } from '../config/reports-page-copy';

const reloadPage = (): void => {
  window.location.reload();
};

export const ReportsError = () => (
  <ErrorState
    message={REPORTS_PAGE_COPY.errorMessage}
    retryLabel={REPORTS_PAGE_COPY.reload}
    onRetry={reloadPage}
  />
);
