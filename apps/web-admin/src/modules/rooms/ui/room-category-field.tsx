'use client';

import type { RoomCategory } from '../types/room-types';
import type { RoomCategoryFieldProps } from '../types/room-ui-props';

import { useId } from 'react';

import { Label, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui';

import { ROOM_FORM_COPY } from '../config/room-copy';
import { ROOM_CATEGORIES, ROOM_CATEGORY_LABELS } from '../config/room-labels';

const isRoomCategory = (value: string): value is RoomCategory =>
  ROOM_CATEGORIES.some((category) => category === value);

export const RoomCategoryField = ({ value, error, onChange }: RoomCategoryFieldProps) => {
  const id = useId();

  const handleValueChange = (next: string): void => {
    if (isRoomCategory(next)) onChange(next);
  };

  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{ROOM_FORM_COPY.category}</Label>
      <Select value={value} onValueChange={handleValueChange}>
        <SelectTrigger id={id} aria-invalid={Boolean(error)} className="w-full">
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
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
};
