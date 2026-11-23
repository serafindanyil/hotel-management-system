'use client';

import type { FieldControl, FieldControlOptions } from '@/shared/types';

import { useCallback, useId } from 'react';

export const useFieldControl = () => {
  const baseId = useId();

  return useCallback(
    (name: string, { error, isRequired }: FieldControlOptions = {}): FieldControl => {
      const id = `${baseId}-${name}`;
      const errorId = `${id}-error`;

      return {
        id,
        errorId,
        control: {
          id,
          'aria-invalid': Boolean(error),
          'aria-describedby': error ? errorId : undefined,
          'aria-required': isRequired,
        },
      };
    },
    [baseId],
  );
};
