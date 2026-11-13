import { ROUTES } from '@/shared/config';

export const isRoomsPath = (pathname: string): boolean =>
  pathname === ROUTES.rooms || pathname.startsWith(`${ROUTES.rooms}/`);
