import type { SettingsFieldName, SettingsSectionId } from '../types/settings-types';

export const SETTINGS_COPY = {
  loading: 'Loading settings…',
  errorTitle: 'Something went wrong. Please try again.',
  retry: 'Try again',
  saved: 'Settings saved.',
} as const;

export const SETTINGS_FIELD_LABELS = {
  checkInHour: 'Check-in hour (0–23)',
  checkOutHour: 'Check-out hour (0–23)',
  cancellationWindowHours: 'Free cancellation window, hours (0–168)',
  bonusRateUah: 'Bonus rate, UAH per point (1–10000)',
} as const satisfies Record<SettingsFieldName, string>;

export const SETTINGS_SECTION_COPY = {
  stay: {
    title: 'Stay times',
    description: 'The hours when guests arrive and leave.',
  },
  cancellation: {
    title: 'Cancellation',
    description: 'How long before arrival a booking can be cancelled for free.',
  },
  bonus: {
    title: 'Bonus',
    description: 'The value of one bonus point in hryvnias.',
  },
} as const satisfies Record<SettingsSectionId, { title: string; description: string }>;

export const SETTINGS_VALIDATION_MESSAGES = {
  wholeNumber: 'Enter a whole number.',
} as const;

export const SETTINGS_ERROR_FALLBACK = 'Something went wrong. Please try again.';
