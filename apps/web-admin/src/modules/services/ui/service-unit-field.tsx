'use client';

import type { PricingUnit } from '../types/service-types';
import type { ServiceUnitFieldProps } from '../types/service-ui-props';

import { useId } from 'react';

import { Label, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui';

import { SERVICE_FORM_COPY } from '../config/service-copy';
import { PRICING_UNIT_LABELS, PRICING_UNITS } from '../config/service-labels';

const isPricingUnit = (value: string): value is PricingUnit =>
  PRICING_UNITS.some((unit) => unit === value);

export const ServiceUnitField = ({ value, error, onChange }: ServiceUnitFieldProps) => {
  const id = useId();

  const handleValueChange = (next: string): void => {
    if (isPricingUnit(next)) onChange(next);
  };

  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{SERVICE_FORM_COPY.unit}</Label>
      <Select value={value} onValueChange={handleValueChange}>
        <SelectTrigger id={id} aria-invalid={Boolean(error)} className="w-full">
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
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
};
