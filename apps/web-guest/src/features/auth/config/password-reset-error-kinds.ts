import type { AuthErrorKind } from '../types/auth-error';

export const RESET_REQUEST_ERROR_KINDS: Partial<Record<string, AuthErrorKind>> = {
  'auth/too-many-requests': 'tooManyRequests',
};

export const RESET_REQUEST_FALLBACK_KIND: AuthErrorKind = 'sendFailed';

export const NO_ACCOUNT_ERROR_CODES: ReadonlySet<string> = new Set(['auth/user-not-found']);

export const RESET_CONFIRM_ERROR_KINDS: Partial<Record<string, AuthErrorKind>> = {
  'auth/expired-action-code': 'expiredLink',
  'auth/invalid-action-code': 'expiredLink',
  'auth/user-not-found': 'expiredLink',
  'auth/user-disabled': 'expiredLink',
  'auth/weak-password': 'weakPassword',
  'auth/too-many-requests': 'tooManyRequests',
};

export const RESET_CONFIRM_FALLBACK_KIND: AuthErrorKind = 'resetUnavailable';
