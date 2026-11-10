export const AUTH_FIELD_COPY = {
  emailLabel: 'Email',
  passwordLabel: 'Password',
  showPassword: 'Show password',
  hidePassword: 'Hide password',
  newPasswordHelp: 'At least 8 characters.',
  newPasswordLabel: 'New password',
  confirmPasswordLabel: 'Confirm new password',
} as const;

export const AUTH_VALIDATION_MESSAGES = {
  emailRequired: 'Enter your email.',
  emailInvalid: 'Enter a valid email, like name@example.com.',
  passwordRequired: 'Enter your password.',
  passwordTooShort: 'Use at least 8 characters.',
  newPasswordRequired: 'Enter a new password.',
  confirmPasswordRequired: 'Confirm your new password.',
  passwordsMismatch: 'Passwords do not match.',
} as const;

export const SIGN_IN_COPY = {
  forgotPassword: 'Forgot password?',
  signUpPrompt: 'New here?',
  signUpLink: 'Create an account',
} as const;

export const SIGN_UP_COPY = {
  signInPrompt: 'Have an account?',
  signInLink: 'Sign in',
} as const;

export const SESSION_COPY = {
  signOut: 'Sign out',
  retry: 'Try again',
  syncFailed: 'We could not load your account. Please try again.',
} as const;

export const PASSWORD_RESET_COPY = {
  description:
    "Enter the email you signed up with and we'll send you a link to set a new password.",
  submit: 'Send reset link',
  submitting: 'Sending…',
  sentTitle: 'Check your email',
  resend: 'Send again',
  backToSignIn: 'Back to sign in',
  backArrow: '←',
} as const;

export const NEW_PASSWORD_COPY = {
  submit: 'Save new password',
  submitting: 'Saving…',
  doneTitle: 'Password updated',
  doneText:
    'Your password has been changed. Sign in with your new password to see your bookings and bonus.',
  signIn: 'Sign in',
} as const;
