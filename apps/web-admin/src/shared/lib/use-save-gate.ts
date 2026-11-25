'use client';

import type { ZodType } from 'zod';

import { useStore } from '@tanstack/react-form';

import { useSchemaValid } from './use-schema-valid';

type SaveGateState<TValues> = { values: TValues; isSubmitting: boolean; isDefaultValue: boolean };

type SaveGateStore<TValues> = Parameters<typeof useStore<SaveGateState<TValues>, boolean>>[0];

export const useSaveGate = <TValues>(store: SaveGateStore<TValues>, schema: ZodType) => {
  const isSubmitting = useStore(store, (state) => state.isSubmitting);
  const isChanged = useStore(store, (state) => !state.isDefaultValue);
  const isSchemaValid = useSchemaValid(store, schema);

  return { isSubmitting, isSaveDisabled: isSubmitting || !isChanged || !isSchemaValid };
};
