import { Skeleton } from '@/shared/ui';

export const PriceSkeleton = () => (
  <div className="flex flex-col gap-xs">
    <Skeleton className="h-5 w-full" />
    <Skeleton className="h-5 w-full" />
    <Skeleton className="mt-sm h-7 w-full" />
  </div>
);
