import type { ResetRequestErrorKind } from '../types/auth-error';

import { FirebaseError } from 'firebase/app';

import {
  RESET_REQUEST_ERROR_KINDS,
  RESET_REQUEST_FALLBACK_KIND,
} from '../config/auth-error-messages';

export const resolveResetRequestErrorKind = (error: unknown): ResetRequestErrorKind => {
  if (!(error instanceof FirebaseError)) return RESET_REQUEST_FALLBACK_KIND;
  const kind = RESET_REQUEST_ERROR_KINDS[error.code] ?? RESET_REQUEST_FALLBACK_KIND;
  if (kind === 'resetMisconfigured') console.error('Password reset request failed', error.code);
  return kind;
};
