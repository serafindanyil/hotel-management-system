export type AuthErrorKind =
  | 'wrongCredentials'
  | 'emailInUse'
  | 'emailTaken'
  | 'tooManyAttempts'
  | 'weakPassword'
  | 'unavailable'
  | 'tooManyRequests'
  | 'sendFailed'
  | 'resetUnavailable'
  | 'expiredLink';

export type AuthErrorMessage = { message: string; link?: { label: string; href: string } };
