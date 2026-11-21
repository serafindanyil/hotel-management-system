import type { ReportStatusFrameProps } from '../types/report-ui-props';

import { ErrorState, LoadingState } from '@/shared/ui';

import { REPORTS_COPY } from '../config/reports-copy';

export const ReportStatusFrame = <TReport,>({
  state,
  onRetry,
  toolbar,
  children,
}: ReportStatusFrameProps<TReport>) => (
  <div className="grid gap-6">
    {toolbar}
    {state.hasFailed && (
      <ErrorState
        message={REPORTS_COPY.errorTitle}
        retryLabel={REPORTS_COPY.retry}
        onRetry={onRetry}
      />
    )}
    {state.isLoading && <LoadingState label={REPORTS_COPY.loading} />}
    {state.report !== undefined && children(state.report)}
  </div>
);
