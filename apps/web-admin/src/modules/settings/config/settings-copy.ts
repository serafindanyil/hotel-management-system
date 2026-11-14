import type { SettingsFieldName } from '../types/settings-types';

export const SETTINGS_COPY = {
  loading: 'Loading settings…',
  errorTitle: 'Something went wrong. Please try again.',
  retry: 'Try again',
  save: 'Save',
  saving: 'Saving…',
  saved: 'Settings saved.',
} as const;

export const SETTINGS_FIELD_LABELS = {
  checkInHour: 'Check-in hour (0–23)',
  checkOutHour: 'Check-out hour (0–23)',
  cancellationWindowHours: 'Free cancellation window, hours (0–168)',
  bonusRateUah: 'Bonus rate, UAH per point (1–10000)',
} as const satisfies Record<SettingsFieldName, string>;

export const SETTINGS_VALIDATION_MESSAGES = {
  wholeNumber: 'Enter a whole number.',
} as const;

export const SETTINGS_ERROR_FALLBACK = 'Something went wrong. Please try again.';
