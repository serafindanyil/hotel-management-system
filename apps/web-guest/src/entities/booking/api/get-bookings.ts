import type { BookingView } from '../types/booking-view';

import { BOOKINGS_MOCK } from './mock-data';

export const getBookings = (): readonly BookingView[] => BOOKINGS_MOCK;

export const getBooking = (bookingId: string): BookingView | null =>
  BOOKINGS_MOCK.find(({ id }) => id === bookingId) ?? null;
