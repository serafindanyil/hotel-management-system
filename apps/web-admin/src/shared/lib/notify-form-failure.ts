import type { FormFailure } from '@/shared/types';

import { SAVE_COPY } from '@/shared/config';

import { notifyError } from './notify';

export const notifyFormFailure = (failure: FormFailure<string>, toastId: string | number): void => {
  notifyError(failure.message ?? SAVE_COPY.fieldsInvalid, toastId);
};
