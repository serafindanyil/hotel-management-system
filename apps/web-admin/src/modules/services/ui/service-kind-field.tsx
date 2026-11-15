'use client';

import type { ServiceKind } from '../types/service-types';
import type { ServiceKindFieldProps } from '../types/service-ui-props';

import {
  FieldFrame,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui';

import { SERVICE_FORM_COPY } from '../config/service-copy';
import { SERVICE_KIND_LABELS, SERVICE_KINDS } from '../config/service-labels';

const isServiceKind = (value: string): value is ServiceKind =>
  SERVICE_KINDS.some((kind) => kind === value);

export const ServiceKindField = ({ value, error, isRequired, onChange }: ServiceKindFieldProps) => {
  const handleValueChange = (next: string): void => {
    if (isServiceKind(next)) onChange(next);
  };

  return (
    <FieldFrame label={SERVICE_FORM_COPY.kind} error={error} isRequired={isRequired}>
      {(control) => (
        <Select value={value} onValueChange={handleValueChange}>
          <SelectTrigger {...control} className="w-full">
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
      )}
    </FieldFrame>
  );
};
