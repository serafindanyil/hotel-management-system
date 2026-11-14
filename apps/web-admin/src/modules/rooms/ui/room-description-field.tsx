'use client';

import type { RoomDescriptionFieldProps } from '../types/room-ui-props';

import { useId } from 'react';

import { Label, Textarea } from '@/shared/ui';

import { ROOM_FORM_COPY } from '../config/room-copy';

export const RoomDescriptionField = ({
  value,
  error,
  onChange,
  onBlur,
}: RoomDescriptionFieldProps) => {
  const id = useId();

  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{ROOM_FORM_COPY.description}</Label>
      <Textarea
        id={id}
        rows={5}
        value={value}
        aria-invalid={Boolean(error)}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
      />
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
};
