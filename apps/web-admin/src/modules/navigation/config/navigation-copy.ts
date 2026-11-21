import { APP_NAME, ROUTES } from '@/shared/config';

export const NAVIGATION_COPY = {
  appName: APP_NAME,
  label: 'Management',
} as const;

export const NAVIGATION_LINKS = [
  { href: ROUTES.frontDesk, label: 'Front desk' },
  { href: ROUTES.rooms, label: 'Rooms' },
  { href: ROUTES.services, label: 'Services' },
  { href: ROUTES.settings, label: 'Settings' },
  { href: ROUTES.reports, label: 'Reports' },
] as const;
