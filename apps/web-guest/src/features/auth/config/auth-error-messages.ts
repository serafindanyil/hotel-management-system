import type { AuthErrorKind, AuthErrorMessage } from '../types/auth-error';

import { ROUTES } from '@/shared/config';

import { MIN_NEW_PASSWORD_LENGTH } from './password-rules';

export const AUTH_ERROR_MESSAGES: Record<AuthErrorKind, AuthErrorMessage> = {
  wrongCredentials: { message: 'The email or password is incorrect.' },
  emailInUse: {
    message: 'An account with this email already exists.',
    link: { label: 'Sign in', href: ROUTES.signIn },
  },
  emailTaken: {
    message:
      'This email is already used by another account. Sign in with the method you used before.',
  },
  tooManyAttempts: {
    message: 'Too many attempts. Try again in a few minutes or reset your password.',
    link: { label: 'Reset password', href: ROUTES.forgotPassword },
  },
  weakPassword: { message: `Use at least ${MIN_NEW_PASSWORD_LENGTH} characters.` },
  unavailable: { message: 'Sign-in is unavailable right now. Please try again shortly.' },
  tooManyRequests: { message: 'Too many requests. Please try again later.' },
  sendFailed: { message: 'We could not send the email. Please try again.' },
  resetUnavailable: {
    message: 'Password reset is unavailable right now. Please try again shortly.',
  },
  expiredLink: {
    message: 'This reset link has expired. Request a new one.',
    link: { label: 'Request a new link', href: ROUTES.forgotPassword },
  },
};

export const FIREBASE_ERROR_KINDS: Partial<Record<string, AuthErrorKind>> = {
  'auth/invalid-credential': 'wrongCredentials',
  'auth/invalid-email': 'wrongCredentials',
  'auth/user-not-found': 'wrongCredentials',
  'auth/wrong-password': 'wrongCredentials',
  'auth/email-already-in-use': 'emailInUse',
  'auth/too-many-requests': 'tooManyAttempts',
  'auth/weak-password': 'weakPassword',
};
