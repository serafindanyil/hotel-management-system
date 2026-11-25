'use client';

import type { SelectFieldProps } from '@/shared/types';

import { useFieldControl } from '@/shared/lib';

import { Field, FieldLabel } from './field';
import { FieldErrorSlot } from './field-error-slot';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';

export const SelectField = <TValue extends string>({
  label,
  value,
  options,
  error,
  isRequired,
  onChange,
}: SelectFieldProps<TValue>) => {
  const getFieldControl = useFieldControl();
  const { id, errorId, control } = getFieldControl('select', { error, isRequired });

  const handleValueChange = (next: string): void => {
    const option = options.find((candidate) => candidate.value === next);
    if (option) onChange(option.value);
  };

  return (
    <Field data-invalid={Boolean(error)} className="gap-2">
      <FieldLabel htmlFor={id} required={isRequired}>
        {label}
      </FieldLabel>
      <Select value={value} onValueChange={handleValueChange}>
        <SelectTrigger {...control} className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <FieldErrorSlot id={errorId} message={error} />
    </Field>
  );
};
