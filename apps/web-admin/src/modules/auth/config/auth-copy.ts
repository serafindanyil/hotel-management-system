export const SIGN_IN_FORM_COPY = {
  title: 'Sign in',
  description: 'Sign in with your manager account.',
  forgotPassword: 'Forgot password?',
  emailLabel: 'Email',
  passwordLabel: 'Password',
  submit: 'Sign in',
  submitting: 'Signing in…',
} as const;

export const FORGOT_PASSWORD_COPY = {
  title: 'Reset your password',
  description: 'Enter your email and we will send you a link to reset your password.',
  emailLabel: 'Email',
  submit: 'Send reset link',
  submitting: 'Sending…',
  sent: 'If an account exists for this email, we sent a link to reset the password.',
  backToSignIn: 'Back to sign in',
} as const;

export const SIGN_IN_VALIDATION_MESSAGES = {
  emailRequired: 'Enter your email.',
  emailInvalid: 'Enter a valid email, like name@example.com.',
  passwordRequired: 'Enter your password.',
} as const;

export const SESSION_COPY = {
  signOut: 'Sign out',
  signOutFailed: 'Could not sign out. Try again.',
  retry: 'Try again',
  loading: 'Loading your account…',
  syncFailedTitle: 'Your account could not be loaded',
  syncFailed: 'The management service did not answer. Try again, or sign out.',
} as const;
