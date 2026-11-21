import type { PointsBalanceProps } from '../types/bonus-props';

import { cn } from '@/shared/lib';
import { Skeleton } from '@/shared/ui';

import { BONUS_COPY } from '../config/bonus-copy';

export const PointsBalanceSkeleton = ({ className }: Pick<PointsBalanceProps, 'className'>) => (
  <div
    role="status"
    className={cn('flex items-center border border-neutral-100 bg-surface-100 p-lg lg:p-xl', className)}
  >
    <Skeleton className="h-14 w-48 lg:h-18" />
    <span className="sr-only">{BONUS_COPY.loading}</span>
  </div>
);
