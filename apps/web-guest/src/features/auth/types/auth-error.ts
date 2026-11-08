export type AuthErrorKind =
  | 'wrongCredentials'
  | 'emailInUse'
  | 'emailTaken'
  | 'tooManyAttempts'
  | 'weakPassword'
  | 'unavailable';

export type AuthErrorMessage = { message: string; link?: { label: string; href: string } };
