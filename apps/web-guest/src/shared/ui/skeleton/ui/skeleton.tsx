import type { SkeletonProps } from '../types/skeleton-props';

import { cn } from '@/shared/lib';

export const Skeleton = ({ className }: SkeletonProps) => (
  <span aria-hidden className={cn('block animate-pulse rounded-sm bg-neutral-100', className)} />
);
