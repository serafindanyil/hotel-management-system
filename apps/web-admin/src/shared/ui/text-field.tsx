'use client';

import type { TextFieldProps } from '@/shared/types';

import { useFieldControl } from '@/shared/lib';

import { Field, FieldLabel } from './field';
import { FieldErrorSlot } from './field-error-slot';
import { Input } from './input';

export const TextField = ({
  label,
  error,
  isRequired,
  onChange,
  ...inputProps
}: TextFieldProps) => {
  const getFieldControl = useFieldControl();
  const { id, errorId, control } = getFieldControl('input', { error, isRequired });

  return (
    <Field data-invalid={Boolean(error)} className="gap-2">
      <FieldLabel htmlFor={id} required={isRequired}>
        {label}
      </FieldLabel>
      <Input {...control} {...inputProps} onChange={(event) => onChange(event.target.value)} />
      <FieldErrorSlot id={errorId} message={error} />
    </Field>
  );
};
