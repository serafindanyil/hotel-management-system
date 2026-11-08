import type { SignInErrorKind } from '../types/auth-error';

import { FirebaseError } from 'firebase/app';

import { FIREBASE_ERROR_KINDS } from '../config/auth-error-messages';

const SIGN_IN_ERROR_KIND_FALLBACK: SignInErrorKind = 'unavailable';

export const resolveSignInErrorKind = (error: unknown): SignInErrorKind => {
  if (!(error instanceof FirebaseError)) return SIGN_IN_ERROR_KIND_FALLBACK;
  return FIREBASE_ERROR_KINDS[error.code] ?? SIGN_IN_ERROR_KIND_FALLBACK;
};
