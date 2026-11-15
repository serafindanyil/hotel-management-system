import { HOTEL_NAME } from '@/shared/config';

import { MAX_DISPLAY_NAME_LENGTH } from './name-rules';
import { MIN_NEW_PASSWORD_LENGTH } from './password-rules';

export const AUTH_FIELD_COPY = {
  nameLabel: 'Your name',
  emailLabel: 'Email',
  passwordLabel: 'Password',
  showPassword: 'Show password',
  hidePassword: 'Hide password',
  newPasswordHelp: `At least ${MIN_NEW_PASSWORD_LENGTH} characters.`,
  newPasswordLabel: 'New password',
  confirmPasswordLabel: 'Confirm new password',
} as const;

export const AUTH_VALIDATION_MESSAGES = {
  nameRequired: 'Enter your name.',
  nameTooLong: `Use at most ${MAX_DISPLAY_NAME_LENGTH} characters.`,
  emailRequired: 'Enter your email.',
  emailInvalid: 'Enter a valid email, like name@example.com.',
  passwordRequired: 'Enter your password.',
  passwordTooShort: `Use at least ${MIN_NEW_PASSWORD_LENGTH} characters.`,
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

export const CREDENTIALS_FORM_COPY = {
  signIn: { submit: 'Sign in', submitting: 'Signing in…' },
  signUp: { submit: 'Create account', submitting: 'Creating account…' },
} as const;

export const SESSION_COPY = {
  signOut: 'Sign out',
  retry: 'Try again',
  syncFailed: 'We could not load your account. Please try again.',
  loading: 'Loading your account…',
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

export const formatSentMessage = (email: string): string =>
  `If an account exists for ${email}, you'll get a link to reset your password. The link works for 1 hour.`;

export const formatResendCountdown = (secondsLeft: number): string =>
  `Send again in ${secondsLeft} s`;

export const NEW_PASSWORD_COPY = {
  description: `Choose a new password of at least ${MIN_NEW_PASSWORD_LENGTH} characters for your ${HOTEL_NAME} account.`,
  retryCheck: 'Check again',
  submit: 'Save new password',
  submitting: 'Saving…',
  doneTitle: 'Password updated',
  doneText:
    'Your password has been changed. Sign in with your new password to see your bookings and bonus.',
  signIn: 'Sign in',
} as const;
