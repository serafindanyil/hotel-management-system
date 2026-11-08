export const AUTH_FIELD_COPY = {
  emailLabel: 'Email',
  passwordLabel: 'Password',
  showPassword: 'Show password',
  hidePassword: 'Hide password',
  newPasswordHelp: 'At least 8 characters.',
} as const;

export const AUTH_VALIDATION_MESSAGES = {
  emailRequired: 'Enter your email.',
  emailInvalid: 'Enter a valid email, like name@example.com.',
  passwordRequired: 'Enter your password.',
  passwordTooShort: 'Use at least 8 characters.',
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
