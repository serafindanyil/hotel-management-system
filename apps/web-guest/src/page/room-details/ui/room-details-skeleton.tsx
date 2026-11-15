import { Skeleton } from '@/shared/ui';

import { ROOM_DETAILS_PAGE_COPY } from '../config/room-details-page-copy';

export const RoomDetailsSkeleton = () => (
  <main className="flex-1 pb-section-sm lg:pb-section">
    <div className="mx-auto max-w-container px-margin-sm pt-md pb-sm lg:px-margin lg:pt-xl lg:pb-md">
      <Skeleton className="h-touch-target w-48" />
    </div>
    <div className="mx-auto grid max-w-container items-start lg:grid-cols-12 lg:gap-gutter lg:px-margin">
      <div className="flex flex-col gap-lg lg:col-span-8 lg:gap-2xl">
        <Skeleton className="aspect-[3/2] w-full rounded-none" />
        <div className="flex flex-col gap-md px-margin-sm lg:px-0">
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-9 w-64" />
          <Skeleton className="h-5 w-48" />
          <Skeleton className="h-24 w-full" />
        </div>
      </div>
      <div className="px-margin-sm pt-lg lg:col-span-4 lg:px-0 lg:pt-0">
        <Skeleton className="h-40 w-full rounded-none" />
      </div>
    </div>
    <p role="status" className="sr-only">
      {ROOM_DETAILS_PAGE_COPY.loading}
    </p>
  </main>
);
