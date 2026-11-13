'use client';

import { pluralize } from '@/shared/lib';
import { Skeleton } from '@/shared/ui';

import { ROOM_DETAILS_PAGE_COPY as COPY } from '../config/room-details-page-copy';
import { useCancellationWindow } from '../model/use-cancellation-window';

export const CancellationNote = () => {
  const { hours, isPending } = useCancellationWindow().state;

  if (isPending) return <Skeleton className="h-4 w-full" />;
  if (hours === undefined) return null;

  const unit = pluralize(hours, COPY.hourSingular, COPY.hourPlural);
  return <p>{`${COPY.cancellationPrefix} ${hours} ${unit} ${COPY.cancellationSuffix}`}</p>;
};
