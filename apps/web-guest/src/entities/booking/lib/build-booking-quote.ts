import type { BookingView, StayQuote } from '../types/booking-view';

import { countNights } from '@/shared/lib';

import { buildStayQuote } from './build-stay-quote';

export const buildBookingQuote = (booking: BookingView): StayQuote =>
  buildStayQuote({
    nights: countNights(booking.checkIn, booking.checkOut),
    nightlyPriceMinor: booking.nightlyPriceMinor,
    charges: booking.charges,
  });
