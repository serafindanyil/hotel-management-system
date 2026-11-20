import type { FrontDeskContentProps } from '../types/front-desk-ui-props';

import { ErrorState, LoadingState } from '@/shared/ui';

import { FRONT_DESK_COPY } from '../config/front-desk-copy';
import { FrontDeskTable } from './front-desk-table';

export const FrontDeskContent = ({ status, bookings, onRetry }: FrontDeskContentProps) => {
  if (status === 'pending') return <LoadingState label={FRONT_DESK_COPY.loading} />;
  if (status === 'error') {
    return (
      <ErrorState
        message={FRONT_DESK_COPY.errorTitle}
        retryLabel={FRONT_DESK_COPY.retry}
        onRetry={onRetry}
      />
    );
  }
  if (bookings.length === 0) {
    return <p className="text-muted-foreground">{FRONT_DESK_COPY.empty}</p>;
  }
  return <FrontDeskTable bookings={bookings} />;
};
