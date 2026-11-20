'use client';

import type { FrontDeskDateFieldProps } from '../types/front-desk-ui-props';

import { useState } from 'react';

import { Input, Label } from '@/shared/ui';

import { FRONT_DESK_COPY } from '../config/front-desk-copy';

const DATE_INPUT_ID = 'front-desk-date';

export const FrontDeskDateField = ({ date, onChange }: FrontDeskDateFieldProps) => {
  const [typed, setTyped] = useState(date);
  const [syncedDate, setSyncedDate] = useState(date);

  if (date !== syncedDate) {
    setSyncedDate(date);
    setTyped(date);
  }

  const handleChange = (value: string): void => {
    setTyped(value);
    onChange(value);
  };

  return (
    <div className="grid max-w-xs gap-2">
      <Label htmlFor={DATE_INPUT_ID}>{FRONT_DESK_COPY.dateLabel}</Label>
      <Input
        id={DATE_INPUT_ID}
        type="date"
        value={typed}
        onChange={(event) => handleChange(event.target.value)}
      />
    </div>
  );
};
