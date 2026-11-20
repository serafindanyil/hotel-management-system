import type { BookingsState } from '../types/booking-view';

import { useQuery } from '@tanstack/react-query';

import { myBookingsQueryOptions } from '../api/bookings-query-options';
import { toBookingView } from '../lib/to-booking-view';

export const useBookings = () => {
  const { data, isPending, isError, refetch } = useQuery(myBookingsQueryOptions());
  const state: BookingsState = {
    bookings: data?.map(toBookingView) ?? [],
    isPending,
    isError,
  };

  return { state, actions: { retry: () => void refetch() } };
};
