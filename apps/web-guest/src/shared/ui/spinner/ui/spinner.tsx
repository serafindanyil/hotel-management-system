import type { SpinnerProps } from '../types/spinner-props';

import { cn } from '@/shared/lib';

export const Spinner = ({ className }: SpinnerProps) => (
  <span
    aria-hidden
    className={cn(
      'inline-block size-4 animate-spin rounded-full border-2 border-current border-t-transparent',
      className,
    )}
  />
);
