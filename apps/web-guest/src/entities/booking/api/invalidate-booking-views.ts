import type { QueryClient } from '@tanstack/react-query';

import {
  availabilitySearchQueryOptions,
  bookingsGetDetailsQueryOptions,
  bookingsListMineQueryOptions,
} from '@/shared/types';

const [LIST_ROOT] = bookingsListMineQueryOptions().queryKey;
const [DETAILS_ROOT] = bookingsGetDetailsQueryOptions({ bookingId: '' }).queryKey;
const [AVAILABILITY_ROOT] = availabilitySearchQueryOptions({ checkIn: '', checkOut: '' }).queryKey;

const BOOKING_VIEW_ROOTS = [LIST_ROOT, DETAILS_ROOT, AVAILABILITY_ROOT] as const;

export const invalidateBookingViews = (queryClient: QueryClient): void => {
  for (const root of BOOKING_VIEW_ROOTS) {
    void queryClient.invalidateQueries({ queryKey: [root] });
  }
};
