import { Skeleton } from '@/shared/ui';

import { BOOKING_DETAILS_PAGE_COPY as COPY } from '../config/booking-details-page-copy';

export const BookingDetailsSkeleton = () => (
  <main className="flex-1 bg-surface-200 pb-section">
    <div className="mx-auto flex max-w-container flex-col gap-xl px-margin-sm pt-lg lg:px-margin">
      <section className="flex flex-col gap-sm">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-10 w-80 max-w-full" />
        <Skeleton className="h-5 w-56" />
      </section>
      <div className="grid grid-cols-1 items-start gap-xl lg:grid-cols-12">
        <Skeleton className="h-64 w-full rounded-none lg:col-span-8" />
        <Skeleton className="h-40 w-full rounded-none lg:col-span-4 lg:col-start-9 lg:row-span-2 lg:row-start-1" />
        <Skeleton className="h-48 w-full rounded-none lg:col-span-8" />
        <Skeleton className="h-40 w-full rounded-none lg:col-span-8" />
      </div>
      <p className="sr-only" role="status">
        {COPY.loading}
      </p>
    </div>
  </main>
);
