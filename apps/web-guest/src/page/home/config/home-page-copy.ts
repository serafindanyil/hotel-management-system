import { HOTEL_NAME, ROUTES } from '@/shared/config';

export const HOME_PAGE_COPY = {
  title: HOTEL_NAME,
} as const;

export const HOME_PAGE_LINKS = [
  { href: ROUTES.signIn, label: 'Sign in' },
  { href: ROUTES.signUp, label: 'Create an account' },
] as const;
