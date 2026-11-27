import type { ReportFrameProps } from '../types/report-ui-props';

import { ReportRangeForm } from './report-range-form';
import { ReportStatusFrame } from './report-status-frame';

export const ReportFrame = <TReport,>({ heading, state, actions, children }: ReportFrameProps<TReport>) => (
  <ReportStatusFrame
    heading={heading}
    state={state}
    onRetry={actions.retry}
    toolbar={
      <ReportRangeForm
        key={`${state.range.from}-${state.range.to}`}
        from={state.range.from}
        to={state.range.to}
        error={state.rangeError}
        onApply={actions.applyRange}
      />
    }
  >
    {children}
  </ReportStatusFrame>
);
