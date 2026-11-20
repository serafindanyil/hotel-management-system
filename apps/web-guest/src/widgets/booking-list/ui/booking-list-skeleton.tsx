import { Skeleton } from '@/shared/ui';

import { BOOKING_LIST_COPY, SKELETON_KEYS } from '../config/booking-list-copy';

export const BookingListSkeleton = () => (
  <ul className="flex flex-col gap-lg">
    {SKELETON_KEYS.map((key) => (
      <li key={key} className="flex flex-col border border-neutral-100 bg-surface-100 sm:flex-row">
        <Skeleton className="aspect-[4/3] w-full rounded-none sm:w-stay-photo sm:shrink-0" />
        <div className="flex flex-1 flex-col gap-md p-lg">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-5 w-64" />
          <Skeleton className="h-5 w-32" />
        </div>
      </li>
    ))}
    <li className="sr-only" role="status">
      {BOOKING_LIST_COPY.loading}
    </li>
  </ul>
);
