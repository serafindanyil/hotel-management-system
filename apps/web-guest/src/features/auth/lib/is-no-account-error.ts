import { FirebaseError } from 'firebase/app';

import { NO_ACCOUNT_ERROR_CODES } from '../config/password-reset-error-kinds';

export const isNoAccountError = (error: unknown): boolean =>
  error instanceof FirebaseError && NO_ACCOUNT_ERROR_CODES.has(error.code);
