import { BOOKINGS_STALE_TIME_MS } from '@/shared/config';
import { bookingsGetOneQueryOptions, bookingsListMineQueryOptions } from '@/shared/types';

export const myBookingsQueryOptions = () => ({
  ...bookingsListMineQueryOptions(),
  staleTime: BOOKINGS_STALE_TIME_MS,
});

export const bookingQueryOptions = (bookingId: string) => ({
  ...bookingsGetOneQueryOptions({ bookingId }),
  staleTime: BOOKINGS_STALE_TIME_MS,
});
