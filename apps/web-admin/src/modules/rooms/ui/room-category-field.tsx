'use client';

import type { RoomCategory } from '../types/room-types';
import type { RoomCategoryFieldProps } from '../types/room-ui-props';

import { ROOM_CATEGORY_LABELS } from '@/shared/config';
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

import { ROOM_FORM_COPY } from '../config/room-copy';
import { ROOM_CATEGORIES } from '../config/room-labels';

const isRoomCategory = (value: string): value is RoomCategory =>
  ROOM_CATEGORIES.some((category) => category === value);

export const RoomCategoryField = ({
  value,
  error,
  isRequired,
  onChange,
}: RoomCategoryFieldProps) => {
  const getFieldControl = useFieldControl();
  const { id, errorId, control } = getFieldControl('select', { error, isRequired });

  const handleValueChange = (next: string): void => {
    if (isRoomCategory(next)) onChange(next);
  };

  return (
    <Field data-invalid={Boolean(error)} className="gap-2">
      <FieldLabel htmlFor={id} required={isRequired}>
        {ROOM_FORM_COPY.category}
      </FieldLabel>
      <Select value={value} onValueChange={handleValueChange}>
        <SelectTrigger {...control} className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {ROOM_CATEGORIES.map((category) => (
            <SelectItem key={category} value={category}>
              {ROOM_CATEGORY_LABELS[category]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <FieldErrorSlot id={errorId} message={error} />
    </Field>
  );
};
