import { Skeleton } from '@/shared/ui';

const SKELETON_ROW_KEYS = ['first', 'second', 'third'] as const;

export const ExtrasSkeleton = () => (
  <div className="flex flex-col gap-xs">
    {SKELETON_ROW_KEYS.map((key) => (
      <Skeleton key={key} className="h-8 w-full" />
    ))}
  </div>
);
