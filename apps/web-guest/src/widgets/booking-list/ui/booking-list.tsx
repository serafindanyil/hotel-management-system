'use client';

import { BookingCard, useBookings } from '@/entities/booking';

import { BOOKING_LIST_COPY } from '../config/booking-list-copy';
import { BookingListEmpty } from './booking-list-empty';
import { BookingListError } from './booking-list-error';
import { BookingListSkeleton } from './booking-list-skeleton';

export const BookingList = () => {
  const { state, actions } = useBookings();
  if (state.isPending) return <BookingListSkeleton />;
  if (state.isError) return <BookingListError onRetry={actions.retry} />;
  if (state.bookings.length === 0) return <BookingListEmpty />;

  return (
    <section aria-label={BOOKING_LIST_COPY.label} className="flex flex-col gap-lg">
      {state.bookings.map((booking) => (
        <BookingCard key={booking.id} booking={booking} />
      ))}
    </section>
  );
};
