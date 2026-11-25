'use client';

import type { FormFailure } from '@/shared/types';

import { useState } from 'react';

import { notifyFormFailure } from './notify-form-failure';
import { removeFieldError } from './remove-field-error';

const EMPTY_FAILURE: FormFailure<string> = { fieldErrors: {} };

export const useFormFailure = <TName extends string>() => {
  const [failure, setFailure] = useState<FormFailure<TName>>(EMPTY_FAILURE);

  const clearFailure = (): void => setFailure(EMPTY_FAILURE);

  const applyFailure = (next: FormFailure<TName>, toastId: string | number): void => {
    setFailure({ fieldErrors: next.fieldErrors });
    notifyFormFailure(next, toastId);
  };

  const bindFieldChange =
    <TValue>(name: TName, handleChange: (value: TValue) => void) =>
    (value: TValue): void => {
      setFailure((current) => removeFieldError(current, name));
      handleChange(value);
    };

  return { fieldErrors: failure.fieldErrors, clearFailure, applyFailure, bindFieldChange };
};
