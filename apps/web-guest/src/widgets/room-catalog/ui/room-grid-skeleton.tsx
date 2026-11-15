import { Skeleton } from '@/shared/ui';

import { ROOM_CATALOG_COPY, SKELETON_KEYS } from '../config/room-catalog-copy';

export const RoomGridSkeleton = () => (
  <ul className="grid grid-cols-1 gap-lg sm:grid-cols-2 lg:grid-cols-3">
    {SKELETON_KEYS.map((key) => (
      <li key={key} className="flex flex-col border border-neutral-100 bg-surface-100">
        <Skeleton className="aspect-[4/3] w-full rounded-none" />
        <div className="flex flex-col gap-md p-lg">
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-6 w-28" />
        </div>
      </li>
    ))}
    <li className="sr-only" role="status">
      {ROOM_CATALOG_COPY.loading}
    </li>
  </ul>
);
