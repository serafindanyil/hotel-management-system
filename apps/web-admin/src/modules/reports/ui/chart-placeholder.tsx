import { cn } from '@/shared/lib';

import { CHART_HEIGHT_CLASS } from '../config/report-rules';
import { REPORTS_COPY } from '../config/reports-copy';

export const ChartPlaceholder = () => (
  <div
    role="status"
    aria-label={REPORTS_COPY.loading}
    className={cn(CHART_HEIGHT_CLASS, 'w-full animate-pulse rounded-lg bg-muted')}
  />
);
