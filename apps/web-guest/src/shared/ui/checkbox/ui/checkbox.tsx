import type { CheckboxProps } from '../types/checkbox-props';

import { cn } from '@/shared/lib';

export const Checkbox = ({ label, className, ...props }: CheckboxProps) => (
  <label className={cn('flex min-h-touch-target cursor-pointer items-center gap-3', className)}>
    <input
      type="checkbox"
      className="size-5 shrink-0 cursor-pointer accent-primary-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300"
      {...props}
    />
    <span className="text-body-md text-neutral-400">{label}</span>
  </label>
);
