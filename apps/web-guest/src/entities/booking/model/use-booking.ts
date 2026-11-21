import type { BookingState } from '../types/booking-view';

import { useQuery } from '@tanstack/react-query';

import { isNotFoundError } from '@/shared/api';

import { bookingQueryOptions } from '../api/bookings-query-options';
import { toBookingDetailsView } from '../lib/to-booking-view';

export const useBooking = (bookingId: string) => {
  const { data, error, isPending, isError, refetch } = useQuery(bookingQueryOptions(bookingId));
  const state: BookingState = {
    booking: data ? toBookingDetailsView(data) : undefined,
    isPending,
    isError,
    isNotFound: isNotFoundError(error),
  };

  return { state, actions: { retry: () => void refetch() } };
};
