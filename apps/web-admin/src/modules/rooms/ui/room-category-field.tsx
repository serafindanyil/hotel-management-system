'use client';

import type { RoomCategory } from '../types/room-types';
import type { RoomCategoryFieldProps } from '../types/room-ui-props';

import { ROOM_CATEGORY_LABELS } from '@/shared/config';
import {
  FieldFrame,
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
  const handleValueChange = (next: string): void => {
    if (isRoomCategory(next)) onChange(next);
  };

  return (
    <FieldFrame label={ROOM_FORM_COPY.category} error={error} isRequired={isRequired}>
      {(control) => (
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
      )}
    </FieldFrame>
  );
};
