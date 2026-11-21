import type { FrontDeskContentProps } from '../types/front-desk-ui-props';

import { ErrorState, LoadingState } from '@/shared/ui';

import { FRONT_DESK_COPY } from '../config/front-desk-copy';
import { FRONT_DESK_SECTIONS } from '../config/front-desk-sections';
import { FrontDeskSectionView } from './front-desk-section-view';

export const FrontDeskContent = ({ status, lists, onRetry }: FrontDeskContentProps) => {
  const errorState = (
    <ErrorState
      message={FRONT_DESK_COPY.errorTitle}
      retryLabel={FRONT_DESK_COPY.retry}
      onRetry={onRetry}
    />
  );
  if (lists === undefined) {
    return status === 'error' ? errorState : <LoadingState label={FRONT_DESK_COPY.loading} />;
  }
  return (
    <div className="grid gap-8">
      {status === 'error' && errorState}
      {FRONT_DESK_SECTIONS.map((section) => (
        <FrontDeskSectionView key={section.key} section={section} bookings={lists[section.key]} />
      ))}
    </div>
  );
};
