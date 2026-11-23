'use client';

import type { PricingUnit } from '../types/service-types';
import type { ServiceUnitFieldProps } from '../types/service-ui-props';

import { useFieldControl } from '@/shared/lib';
import {
  Field,
  FieldErrorSlot,
  FieldLabel,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui';

import { SERVICE_FORM_COPY } from '../config/service-copy';
import { PRICING_UNIT_LABELS, PRICING_UNITS } from '../config/service-labels';

const isPricingUnit = (value: string): value is PricingUnit =>
  PRICING_UNITS.some((unit) => unit === value);

export const ServiceUnitField = ({ value, error, isRequired, onChange }: ServiceUnitFieldProps) => {
  const getFieldControl = useFieldControl();
  const { id, errorId, control } = getFieldControl('select', { error, isRequired });

  const handleValueChange = (next: string): void => {
    if (isPricingUnit(next)) onChange(next);
  };

  return (
    <Field data-invalid={Boolean(error)} className="gap-2">
      <FieldLabel htmlFor={id} required={isRequired}>
        {SERVICE_FORM_COPY.unit}
      </FieldLabel>
      <Select value={value} onValueChange={handleValueChange}>
        <SelectTrigger {...control} className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {PRICING_UNITS.map((unit) => (
            <SelectItem key={unit} value={unit}>
              {PRICING_UNIT_LABELS[unit]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <FieldErrorSlot id={errorId} message={error} />
    </Field>
  );
};
