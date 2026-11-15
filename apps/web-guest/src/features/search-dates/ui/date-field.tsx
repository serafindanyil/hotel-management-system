import type { DateFieldProps } from '../types/search-dates';

import { cn } from '@/shared/lib';
import { Icon } from '@/shared/ui';

const INPUT_CLASS =
  'h-touch-target w-full rounded-sm border border-neutral-200 bg-surface-100 pl-10 pr-3 text-body-md text-neutral-400 focus:border-primary-300 focus:outline-none focus:ring-0';
const INVALID_INPUT_CLASS = 'border-error-500';

export const DateField = ({
  label,
  value,
  onChange,
  isInvalid = false,
  className,
}: DateFieldProps) => (
  <label className={cn('flex flex-col gap-xs', className)}>
    <span className="text-label-md text-neutral-400">{label}</span>
    <span className="relative flex items-center">
      <Icon name="calendar" className="pointer-events-none absolute left-3 size-5 text-primary-300" />
      <input
        type="date"
        value={value}
        onChange={onChange}
        aria-invalid={isInvalid}
        className={cn(INPUT_CLASS, isInvalid && INVALID_INPUT_CLASS)}
      />
    </span>
  </label>
);
