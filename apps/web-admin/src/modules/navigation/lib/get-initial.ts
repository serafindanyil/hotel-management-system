import { NAVIGATION_COPY } from '../config/navigation-copy';

export const getInitial = (email: string): string =>
  email.trim().charAt(0).toUpperCase() || NAVIGATION_COPY.userFallbackInitial;
