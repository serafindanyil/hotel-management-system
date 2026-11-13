import { HOTEL_NAME, ROUTES } from '@/shared/config';

export const SITE_HEADER_COPY = {
  logoLabel: `${HOTEL_NAME} home`,
  menuOpen: 'Open menu',
  menuClose: 'Close menu',
  navLabel: 'Main',
  menuId: 'site-header-nav',
  scrollThresholdPx: 160,
  rooms: 'Rooms',
  signIn: 'Sign in',
  signUp: 'Sign up',
  accountMenu: 'My account',
  sessionLoading: 'Loading your account',
} as const;

export const ACCOUNT_MENU_LINKS = [
  { href: ROUTES.accountBookings, label: 'My bookings' },
  { href: ROUTES.accountBonus, label: 'Bonus' },
] as const;
