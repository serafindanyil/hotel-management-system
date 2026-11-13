import type { BadgeProps } from '../types/badge-props';

import { cn } from '@/shared/lib';

export const Badge = ({ className, ...props }: BadgeProps) => (
  <span
    className={cn(
      'inline-flex items-center rounded-sm bg-secondary-100 px-2 py-1 text-label-sm text-neutral-400',
      className,
    )}
    {...props}
  />
);
