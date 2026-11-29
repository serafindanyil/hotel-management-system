import { HOTEL_NAME, ROUTES } from '@/shared/config';

export const SITE_FOOTER_COPY = {
  tagline:
    'Quiet boutique stays in wood, linen, and warm stone. Book directly and pay at the hotel.',
  exploreTitle: 'Explore',
  accountTitle: 'Guest account',
  deskTitle: 'Hotel desk',
  deskAddress: '30 Stepana Bandery Street, Lviv, Lviv Oblast, 79000',
  deskEmail: 'desk@casaterracotta.ua',
  deskPhone: '+380 32 234 56 78',
  copyrightSuffix: `${HOTEL_NAME}. All rights reserved.`,
  checkInLabel: 'Check-in',
  checkOutLabel: 'Check-out',
  payAtHotel: 'Pay at the hotel',
  freeCancellationPrefix: 'Free cancellation',
  freeCancellationSuffix: 'before check-in',
} as const;

export const EXPLORE_LINKS = [
  { href: ROUTES.rooms, label: 'All rooms' },
  { href: `${ROUTES.rooms}?category=ECONOMY`, label: 'Economy' },
  { href: `${ROUTES.rooms}?category=STANDARD`, label: 'Standard' },
  { href: `${ROUTES.rooms}?category=LUXURY`, label: 'Luxury' },
] as const;

export const ACCOUNT_LINKS = [
  { href: ROUTES.accountBookings, label: 'My bookings' },
  { href: ROUTES.accountBonus, label: 'Bonus' },
] as const;

export const SIGNED_OUT_LINKS = [
  { href: ROUTES.signIn, label: 'Sign in' },
  { href: ROUTES.signUp, label: 'Create an account' },
] as const;
