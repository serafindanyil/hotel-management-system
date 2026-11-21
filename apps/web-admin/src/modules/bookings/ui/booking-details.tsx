'use client';

import type { BookingDetailsProps } from '../types/booking-ui-props';

import { ErrorState, LoadingState } from '@/shared/ui';

import { BOOKING_DETAILS_COPY } from '../config/booking-copy';
import { useBookingDetails } from '../model/use-booking-details';
import { BookingDetailsCard } from './booking-details-card';
import { BookingHistoryTable } from './booking-history-table';
import { BookingNotFound } from './booking-not-found';
import { BookingServicesTable } from './booking-services-table';

export const BookingDetails = ({ bookingId }: BookingDetailsProps) => {
  const { state, actions } = useBookingDetails(bookingId);
  const { booking } = state;

  if (state.isMissing) return <BookingNotFound />;
  if (state.status === 'pending') return <LoadingState label={BOOKING_DETAILS_COPY.loading} />;
  if (!booking) {
    return (
      <ErrorState
        message={BOOKING_DETAILS_COPY.errorTitle}
        retryLabel={BOOKING_DETAILS_COPY.retry}
        onRetry={actions.retry}
      />
    );
  }

  return (
    <div className="grid gap-6">
      <BookingDetailsCard booking={booking} />
      <BookingServicesTable services={booking.services} />
      <BookingHistoryTable history={booking.history} />
    </div>
  );
};
