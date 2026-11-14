import type { FormFailure } from '@/shared/types';

import { ApiError } from '@/shared/api';

export const mapApiFieldErrors = <TName extends string>(
  error: ApiError,
  fieldMap: Readonly<Record<string, TName>>,
): FormFailure<TName> => {
  const failure: FormFailure<TName> = { fieldErrors: {} };
  for (const { field, message } of error.fieldErrors ?? []) {
    const name = Object.hasOwn(fieldMap, field) ? fieldMap[field] : undefined;
    if (name) failure.fieldErrors[name] ??= message;
    else failure.message ??= message;
  }
  return failure;
};
