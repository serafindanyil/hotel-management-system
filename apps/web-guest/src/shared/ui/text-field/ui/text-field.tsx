'use client';

import type { TextFieldProps } from '../types/text-field-props';

import { useId } from 'react';

import { cn } from '@/shared/lib';
import { FieldMessage } from '@/shared/ui/field-message';

const INPUT_CLASS =
  'h-touch-target w-full rounded-sm border border-neutral-200 bg-surface-100 px-3 text-body-md text-neutral-400 focus-visible:border-primary-300 focus-visible:outline-none disabled:bg-neutral-100 disabled:text-neutral-300 aria-[invalid=true]:border-error-500';

const LABEL_CLASS = 'text-label-md text-neutral-400';

const buildDescribedBy = (ids: (string | false)[]): string | undefined =>
  ids.filter(Boolean).join(' ') || undefined;

export const TextField = ({
  label,
  error,
  description,
  isMessageReserved = true,
  endSlot,
  labelClassName,
  className,
  ...props
}: TextFieldProps) => {
  const id = useId();
  const descriptionId = `${id}-description`;
  const errorId = `${id}-error`;

  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <label htmlFor={id} className={cn(LABEL_CLASS, labelClassName)}>
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={buildDescribedBy([Boolean(description) && descriptionId, Boolean(error) && errorId])}
          className={cn(INPUT_CLASS, Boolean(endSlot) && 'pr-11')}
          {...props}
        />
        {endSlot && <div className="absolute inset-y-0 right-0 flex items-center">{endSlot}</div>}
      </div>
      {description && (
        <p id={descriptionId} className="text-body-sm text-neutral-300">
          {description}
        </p>
      )}
      {isMessageReserved && (
        <FieldMessage id={errorId}>{error}</FieldMessage>
      )}
    </div>
  );
};
