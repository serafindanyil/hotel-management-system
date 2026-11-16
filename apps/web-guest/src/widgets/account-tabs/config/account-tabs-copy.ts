import { ROUTES } from '@/shared/config';

export const ACCOUNT_TABS_COPY = { navLabel: 'Account' } as const;

export const ACCOUNT_TABS = [
  { href: ROUTES.accountBookings, label: 'My bookings' },
  { href: ROUTES.accountBonus, label: 'Rewards' },
] as const;
