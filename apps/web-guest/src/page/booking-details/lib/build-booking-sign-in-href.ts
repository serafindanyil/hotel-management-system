import { buildPathWithReturn } from '@/features/auth';
import { ROUTES } from '@/shared/config';

export const buildBookingSignInHref = (bookingId: string): string =>
  buildPathWithReturn(ROUTES.signIn, ROUTES.accountBookingDetails(bookingId));
