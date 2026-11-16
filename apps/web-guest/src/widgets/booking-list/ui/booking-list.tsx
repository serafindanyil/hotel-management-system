'use client';

import { BookingCard, useBookings } from '@/entities/booking';

import { BOOKING_LIST_COPY } from '../config/booking-list-copy';

export const BookingList = () => {
  const { state } = useBookings();
  return (
    <section aria-label={BOOKING_LIST_COPY.label} className="flex flex-col gap-lg">
      {state.bookings.map((booking) => (
        <BookingCard key={booking.id} booking={booking} />
      ))}
    </section>
  );
};
