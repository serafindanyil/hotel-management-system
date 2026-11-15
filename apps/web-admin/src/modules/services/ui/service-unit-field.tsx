'use client';

import type { PricingUnit } from '../types/service-types';
import type { ServiceUnitFieldProps } from '../types/service-ui-props';

import {
  FieldFrame,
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
  const handleValueChange = (next: string): void => {
    if (isPricingUnit(next)) onChange(next);
  };

  return (
    <FieldFrame label={SERVICE_FORM_COPY.unit} error={error} isRequired={isRequired}>
      {(control) => (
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
      )}
    </FieldFrame>
  );
};
