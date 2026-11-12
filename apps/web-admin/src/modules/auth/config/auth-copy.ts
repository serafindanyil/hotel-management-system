export const SIGN_IN_FORM_COPY = {
  emailLabel: 'Email',
  passwordLabel: 'Password',
  submit: 'Sign in',
  submitting: 'Signing in…',
} as const;

export const SIGN_IN_VALIDATION_MESSAGES = {
  emailRequired: 'Enter your email.',
  emailInvalid: 'Enter a valid email, like name@example.com.',
  passwordRequired: 'Enter your password.',
} as const;

export const SESSION_COPY = {
  signOut: 'Sign out',
  retry: 'Try again',
  loading: 'Loading your account…',
  syncFailedTitle: 'Your account could not be loaded',
  syncFailed: 'The management service did not answer. Try again, or sign out.',
} as const;
