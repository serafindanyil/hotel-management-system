'use client';

import type { RoomDescriptionFieldProps } from '../types/room-ui-props';

import { useFieldControl } from '@/shared/lib';
import { Field, FieldErrorSlot, FieldLabel, Textarea } from '@/shared/ui';

import { ROOM_FORM_COPY } from '../config/room-copy';

export const RoomDescriptionField = ({
  value,
  error,
  isRequired,
  onChange,
  onBlur,
}: RoomDescriptionFieldProps) => {
  const getFieldControl = useFieldControl();
  const { id, errorId, control } = getFieldControl('description', { error, isRequired });

  return (
    <Field data-invalid={Boolean(error)} className="gap-2">
      <FieldLabel htmlFor={id} required={isRequired}>
        {ROOM_FORM_COPY.description}
      </FieldLabel>
      <Textarea
        {...control}
        rows={5}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
      />
      <FieldErrorSlot id={errorId} message={error} />
    </Field>
  );
};
