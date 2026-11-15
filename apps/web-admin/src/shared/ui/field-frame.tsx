'use client';

import type { FieldFrameProps } from '@/shared/types';

import { useId } from 'react';

import { FieldError } from './field-error';
import { FieldLabel } from './field-label';

export const FieldFrame = ({ label, error, isRequired, children }: FieldFrameProps) => {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className="grid gap-2">
      <FieldLabel htmlFor={id} isRequired={isRequired}>
        {label}
      </FieldLabel>
      {children({
        id,
        'aria-invalid': Boolean(error),
        'aria-describedby': error ? errorId : undefined,
        'aria-required': isRequired,
      })}
      <FieldError id={errorId} message={error} />
    </div>
  );
};
