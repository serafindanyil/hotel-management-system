import type { AuthBannerKind, SignInErrorKind } from '../types/auth-error';

export const AUTH_BANNER_MESSAGES: Record<AuthBannerKind, string> = {
  wrongCredentials: 'The email or password is incorrect.',
  tooManyAttempts: 'Too many attempts. Try again in a few minutes.',
  unavailable: 'Sign-in is unavailable right now. Please try again shortly.',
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
