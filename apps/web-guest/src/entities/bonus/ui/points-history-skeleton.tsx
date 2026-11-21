import { Skeleton } from '@/shared/ui';

import { SKELETON_ROW_KEYS } from '../config/bonus-copy';

export const PointsHistorySkeleton = () => (
  <div
    aria-hidden
    className="flex flex-col gap-md border border-neutral-100 bg-surface-100 p-lg lg:p-xl"
  >
    <Skeleton className="h-7 w-40" />
    <ul className="flex flex-col">
      {SKELETON_ROW_KEYS.map((key) => (
        <li key={key} className="flex items-center justify-between border-b border-neutral-100 py-md last:border-b-0">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-6 w-12" />
        </li>
      ))}
    </ul>
  </div>
);
