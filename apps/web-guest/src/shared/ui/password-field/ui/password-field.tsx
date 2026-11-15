'use client';

import type { PasswordFieldProps } from '../types/password-field-props';

import { useState } from 'react';

import { Icon } from '@/shared/ui/icon';
import { TextField } from '@/shared/ui/text-field';

const TOGGLE_CLASS =
  'inline-flex h-touch-target w-touch-target items-center justify-center text-neutral-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300 lg:hover:text-neutral-400';

export const PasswordField = ({ showLabel, hideLabel, ...props }: PasswordFieldProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const handleToggle = (): void => setIsVisible((visible) => !visible);

  return (
    <TextField
      type={isVisible ? 'text' : 'password'}
      endSlot={
        <button
          type="button"
          aria-label={isVisible ? hideLabel : showLabel}
          aria-pressed={isVisible}
          onClick={handleToggle}
          className={TOGGLE_CLASS}
        >
          <Icon name={isVisible ? 'eyeOff' : 'eye'} />
        </button>
      }
      {...props}
    />
  );
};
