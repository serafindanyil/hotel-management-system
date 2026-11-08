'use client';

import type { PasswordFieldProps } from '../types/password-field-props';

import { useState } from 'react';

import { Button } from '@/shared/ui/button';
import { TextField } from '@/shared/ui/text-field';

export const PasswordField = ({ showLabel, hideLabel, ...props }: PasswordFieldProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const handleToggle = (): void => setIsVisible((visible) => !visible);

  return (
    <TextField
      type={isVisible ? 'text' : 'password'}
      endSlot={
        <Button variant="secondary" aria-pressed={isVisible} onClick={handleToggle}>
          {isVisible ? hideLabel : showLabel}
        </Button>
      }
      {...props}
    />
  );
};
