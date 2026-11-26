import { FirebaseError } from 'firebase/app';

import { NO_ACCOUNT_ERROR_CODE } from '../config/auth-error-messages';

export const isNoAccountError = (error: unknown): boolean =>
  error instanceof FirebaseError && error.code === NO_ACCOUNT_ERROR_CODE;
