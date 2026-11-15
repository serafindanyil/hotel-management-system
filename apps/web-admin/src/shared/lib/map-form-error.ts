import type { FormFailure } from '@/shared/types';

import { ApiError, NetworkError } from '@/shared/api';

import { mapApiFieldErrors } from './map-api-field-errors';

type MapFormErrorOptions<TName extends string> = {
  fieldMap: Readonly<Record<string, TName>>;
  fallback: string;
  mapApiError?: (error: ApiError) => FormFailure<TName> | undefined;
};

export const mapFormError = <TName extends string>(
  error: unknown,
  { fieldMap, fallback, mapApiError }: MapFormErrorOptions<TName>,
): FormFailure<TName> => {
  if (error instanceof NetworkError) return { fieldErrors: {}, message: error.message };
  if (!(error instanceof ApiError)) return { fieldErrors: {}, message: fallback };
  const special = mapApiError?.(error);
  if (special) return special;
  if (error.fieldErrors?.length) return mapApiFieldErrors(error, fieldMap);
  return { fieldErrors: {}, message: error.message };
};
