import { bookingsGetDetailsQueryOptions } from '@/shared/types';

export const bookingDetailsQueryOptions = (bookingId: string) => ({
  ...bookingsGetDetailsQueryOptions({ bookingId }),
  retry: false,
});
