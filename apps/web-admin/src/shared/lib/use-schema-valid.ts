'use client';

import type { ZodType } from 'zod';

import { useStore } from '@tanstack/react-form';

type ValuesStore<TValues> = Parameters<typeof useStore<{ values: TValues }, boolean>>[0];

export const useSchemaValid = <TValues>(store: ValuesStore<TValues>, schema: ZodType): boolean =>
  useStore(store, (state) => schema.safeParse(state.values).success);
