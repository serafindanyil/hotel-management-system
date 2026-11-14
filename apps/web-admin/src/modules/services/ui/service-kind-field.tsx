'use client';

import type { ServiceKind } from '../types/service-types';
import type { ServiceKindFieldProps } from '../types/service-ui-props';

import { useId } from 'react';

import { Label, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui';

import { SERVICE_FORM_COPY } from '../config/service-copy';
import { SERVICE_KIND_LABELS, SERVICE_KINDS } from '../config/service-labels';

const isServiceKind = (value: string): value is ServiceKind =>
  SERVICE_KINDS.some((kind) => kind === value);

export const ServiceKindField = ({ value, error, onChange }: ServiceKindFieldProps) => {
  const id = useId();

  const handleValueChange = (next: string): void => {
    if (isServiceKind(next)) onChange(next);
  };

  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{SERVICE_FORM_COPY.kind}</Label>
      <Select value={value} onValueChange={handleValueChange}>
        <SelectTrigger id={id} aria-invalid={Boolean(error)} className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {SERVICE_KINDS.map((kind) => (
            <SelectItem key={kind} value={kind}>
              {SERVICE_KIND_LABELS[kind]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
};
