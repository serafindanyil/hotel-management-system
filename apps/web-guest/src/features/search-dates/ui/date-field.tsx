import type { DateFieldProps, DateLabelSize } from '../types/search-dates';

import { useId } from 'react';

import { cn } from '@/shared/lib';
import { Icon } from '@/shared/ui';

import { SEARCH_DATES_COPY as COPY } from '../config/search-dates-copy';
import { formatFieldDate } from '../lib/format-field-date';

const BUTTON_CLASS =
  'flex h-touch-target w-full items-center rounded-sm border border-neutral-200 bg-surface-100 pl-10 pr-3 text-left text-body-md text-neutral-400 focus:border-primary-300 focus:outline-none focus:ring-0';
const INVALID_BUTTON_CLASS = 'border-error-500';
const PLACEHOLDER_CLASS = 'text-neutral-300';
const LABEL_CLASSES = {
  sm: 'text-label-sm text-neutral-400',
  md: 'text-label-md text-neutral-400',
} as const satisfies Record<DateLabelSize, string>;

export const DateField = ({
  label,
  value,
  status,
  onClick,
  buttonRef,
  appearance = {},
  children,
}: DateFieldProps) => {
  const { labelSize = 'sm', className } = appearance;
  const labelId = useId();
  const buttonId = useId();

  return (
    <div className={cn('relative flex flex-col gap-xs', className)}>
      <label id={labelId} htmlFor={buttonId} className={LABEL_CLASSES[labelSize]}>
        {label}
      </label>
      <span className="relative flex items-center">
        <Icon name="calendar" className="pointer-events-none absolute left-3 size-5 text-primary-300" />
        <button
          ref={buttonRef}
          id={buttonId}
          type="button"
          onClick={onClick}
          aria-labelledby={`${labelId} ${buttonId}`}
          aria-haspopup="dialog"
          aria-expanded={status.isExpanded}
          className={cn(BUTTON_CLASS, status.isInvalid && INVALID_BUTTON_CLASS)}
        >
          <span className={cn(!value && PLACEHOLDER_CLASS)}>
            {value ? formatFieldDate(value) : COPY.addDate}
          </span>
        </button>
      </span>
      {children}
    </div>
  );
};
