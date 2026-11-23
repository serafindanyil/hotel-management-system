'use client';

import type { ServiceKind } from '../types/service-types';
import type { ServiceKindFieldProps } from '../types/service-ui-props';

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
import { SERVICE_KIND_LABELS, SERVICE_KINDS } from '../config/service-labels';

const isServiceKind = (value: string): value is ServiceKind =>
  SERVICE_KINDS.some((kind) => kind === value);

export const ServiceKindField = ({ value, error, isRequired, onChange }: ServiceKindFieldProps) => {
  const getFieldControl = useFieldControl();
  const { id, errorId, control } = getFieldControl('select', { error, isRequired });

  const handleValueChange = (next: string): void => {
    if (isServiceKind(next)) onChange(next);
  };

  return (
    <Field data-invalid={Boolean(error)} className="gap-2">
      <FieldLabel htmlFor={id} required={isRequired}>
        {SERVICE_FORM_COPY.kind}
      </FieldLabel>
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
      <FieldErrorSlot id={errorId} message={error} />
    </Field>
  );
};
