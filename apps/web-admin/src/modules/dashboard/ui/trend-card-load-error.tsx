import { reloadPage } from '@/shared/lib';
import { ChartCard, ErrorState } from '@/shared/ui';

import { DASHBOARD_COPY } from '../config/dashboard-copy';

const { trend: copy } = DASHBOARD_COPY;

export const TrendCardLoadError = () => (
  <ChartCard title={copy.title} description={copy.description}>
    <ErrorState message={copy.errorTitle} retryLabel={DASHBOARD_COPY.reload} onRetry={reloadPage} />
  </ChartCard>
);
