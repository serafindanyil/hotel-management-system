import { APP_NAME } from '@/shared/config';

export const NAVIGATION_COPY = {
  appName: APP_NAME,
  signOut: 'Sign out',
  userFallbackInitial: 'M',
  toggleTheme: 'Toggle theme',
  roomCrumb: 'Room',
  bookingCrumb: 'Booking',
} as const;

export const THEME_LABELS = {
  light: 'Light',
  dark: 'Dark',
  system: 'System',
} as const;
