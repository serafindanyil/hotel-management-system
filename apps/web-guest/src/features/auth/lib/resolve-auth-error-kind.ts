import type { AuthErrorKind } from '../types/auth-error';

import { FirebaseError } from 'firebase/app';

import { FIREBASE_ERROR_KINDS } from '../config/auth-error-messages';

const AUTH_ERROR_KIND_FALLBACK: AuthErrorKind = 'unavailable';

export const resolveAuthErrorKind = (error: unknown): AuthErrorKind => {
  if (!(error instanceof FirebaseError)) return AUTH_ERROR_KIND_FALLBACK;
  return FIREBASE_ERROR_KINDS[error.code] ?? AUTH_ERROR_KIND_FALLBACK;
};
