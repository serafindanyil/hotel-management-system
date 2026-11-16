'use client';

import { pluralize } from '@/shared/lib';
import { Skeleton } from '@/shared/ui';

import { BOOKING_PANEL_COPY } from '../config/booking-panel-copy';
import { useCancellationWindow } from '../model/use-cancellation-window';

export const CancellationNote = () => {
  const { hours, isPending } = useCancellationWindow().state;

  if (isPending) return <Skeleton className="h-4 w-full" />;
  if (hours === undefined) return null;

  const unit = pluralize(hours, BOOKING_PANEL_COPY.hourSingular, BOOKING_PANEL_COPY.hourPlural);
  return (
    <p>{`${BOOKING_PANEL_COPY.cancellationPrefix} ${hours} ${unit} ${BOOKING_PANEL_COPY.cancellationSuffix}`}</p>
  );
};
