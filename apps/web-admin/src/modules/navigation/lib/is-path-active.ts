import { ROUTES } from '@/shared/config';

export const isPathActive = (pathname: string, href: string): boolean =>
  href === ROUTES.home ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
