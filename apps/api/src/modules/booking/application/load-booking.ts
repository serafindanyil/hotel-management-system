import type { Booking } from '../domain/booking.js';
import type { BookingRepository } from '../domain/booking-repository.js';
import type { Actor } from '../domain/booking-status.js';

import { BookingNotFoundError } from './booking-not-found-error.js';

export const loadBooking = async (bookings: BookingRepository, id: string): Promise<Booking> => {
  const booking = await bookings.findById(id);
  if (booking === null) throw new BookingNotFoundError();
  return booking;
};

// A booking the actor may not see gets the reply of a missing booking.
export const loadVisibleBooking = async (
  bookings: BookingRepository,
  id: string,
  actor: Actor,
): Promise<Booking> => {
  const booking = await loadBooking(bookings, id);
  if (!booking.isVisibleTo(actor)) throw new BookingNotFoundError();
  return booking;
};

// Only the guest who owns the booking may act on it; a manager and any other guest get the reply of a missing booking.
export const loadOwnedBooking = async (
  bookings: BookingRepository,
  id: string,
  actor: Actor,
): Promise<Booking> => {
  const booking = await loadBooking(bookings, id);
  if (booking.guestId !== actor.userId) throw new BookingNotFoundError();
  return booking;
};
