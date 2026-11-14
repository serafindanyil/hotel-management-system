import type { FormFailure } from '@/shared/types';

export const removeFieldError = <TName extends string>(
  failure: FormFailure<TName>,
  name: TName,
): FormFailure<TName> => {
  if (!failure.fieldErrors[name]) return failure;
  return { ...failure, fieldErrors: { ...failure.fieldErrors, [name]: undefined } };
};
