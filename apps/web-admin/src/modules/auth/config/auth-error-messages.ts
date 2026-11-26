import type { AuthBannerKind, ResetRequestErrorKind, SignInErrorKind } from '../types/auth-error';

export const AUTH_BANNER_MESSAGES: Record<AuthBannerKind, string> = {
  wrongCredentials: 'The email or password is incorrect.',
  tooManyAttempts: 'Too many attempts. Try again in a few minutes.',
  unavailable: 'Sign-in is unavailable right now. Please try again shortly.',
  resetUnavailable: 'The reset email could not be sent right now. Please try again shortly.',
  resetMisconfigured:
    'Password reset is not available for this site yet. Contact the administrator.',
  emailTaken:
    'This email is already used by another account. Sign in with the method you used before.',
  noAccess: 'This account has no management access.',
};

export const FIREBASE_ERROR_KINDS: Partial<Record<string, SignInErrorKind>> = {
  'auth/invalid-credential': 'wrongCredentials',
  'auth/invalid-email': 'wrongCredentials',
  'auth/user-not-found': 'wrongCredentials',
  'auth/wrong-password': 'wrongCredentials',
  'auth/too-many-requests': 'tooManyAttempts',
};

export const RESET_REQUEST_ERROR_KINDS: Partial<Record<string, ResetRequestErrorKind>> = {
  'auth/too-many-requests': 'tooManyAttempts',
  'auth/unauthorized-continue-uri': 'resetMisconfigured',
  'auth/invalid-continue-uri': 'resetMisconfigured',
  'auth/missing-continue-uri': 'resetMisconfigured',
};

export const RESET_REQUEST_FALLBACK_KIND: ResetRequestErrorKind = 'resetUnavailable';

export const NO_ACCOUNT_ERROR_CODE = 'auth/user-not-found';
