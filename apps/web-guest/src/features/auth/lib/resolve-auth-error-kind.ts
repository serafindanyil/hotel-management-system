import type { AuthErrorKind } from '../types/auth-error';

import { FirebaseError } from 'firebase/app';

import { FIREBASE_ERROR_KINDS } from '../config/auth-error-messages';

type ErrorKindMap = Partial<Record<string, AuthErrorKind>>;

const AUTH_ERROR_KIND_FALLBACK: AuthErrorKind = 'unavailable';

export const resolveErrorKind = (
  error: unknown,
  kinds: ErrorKindMap,
  fallback: AuthErrorKind,
): AuthErrorKind => {
  if (!(error instanceof FirebaseError)) return fallback;
  return kinds[error.code] ?? fallback;
};

export const resolveAuthErrorKind = (error: unknown): AuthErrorKind =>
  resolveErrorKind(error, FIREBASE_ERROR_KINDS, AUTH_ERROR_KIND_FALLBACK);
