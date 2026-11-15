'use client';

import type { RoomDescriptionFieldProps } from '../types/room-ui-props';

import { FieldFrame, Textarea } from '@/shared/ui';

import { ROOM_FORM_COPY } from '../config/room-copy';

export const RoomDescriptionField = ({
  value,
  error,
  isRequired,
  onChange,
  onBlur,
}: RoomDescriptionFieldProps) => (
  <FieldFrame label={ROOM_FORM_COPY.description} error={error} isRequired={isRequired}>
    {(control) => (
      <Textarea
        {...control}
        rows={5}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
      />
    )}
  </FieldFrame>
);
