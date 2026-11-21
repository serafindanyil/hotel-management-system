import { useQuery } from '@tanstack/react-query';

import { isNotFoundError } from '@/shared/api';

import { isBookingId } from '../lib/is-booking-id';
import { mapBookingDetails } from '../lib/map-booking-details';
import { bookingDetailsQueryOptions } from './booking-queries';

export const useBookingDetails = (bookingId: string) => {
  const isMalformed = !isBookingId(bookingId);
  const query = useQuery({ ...bookingDetailsQueryOptions(bookingId), enabled: !isMalformed });

  const handleRetry = (): void => {
    void query.refetch();
  };

  return {
    state: {
      status: query.status,
      booking: query.data ? mapBookingDetails(query.data) : undefined,
      isMissing: isMalformed || isNotFoundError(query.error),
    },
    actions: { retry: handleRetry },
  };
};
