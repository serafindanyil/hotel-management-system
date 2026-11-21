import type { Booking } from './booking.js';
import type { BookingStatus, HistoryEntry } from './booking-status.js';
import type { CalendarDate } from '../../../shared/calendar-date.js';

// The writes of one transaction; each runs on it, so all of them commit or none does.
export interface BookingUnitOfWork {
  // Locks the guest's row, so concurrent bookings of one guest run one after another,
  // and counts the guest's bookings waiting for confirmation.
  lockGuestAndCountPending(guestId: string): Promise<number>;

  // Stores a new booking with its lines and its unsaved history.
  insert(booking: Booking): Promise<void>;

  // Stores the booking's new status, check-out, check-out instant, total and line amounts and its unsaved history, only
  // while the stored row still holds the expected status and the check-out the booking was loaded with. Throws InvalidBookingStateError with the
  // stored status when it does not, and BookingNotFoundError when the row is gone.
  update(booking: Booking, expectedStatus: BookingStatus): Promise<void>;
}

export abstract class BookingRepository {
  abstract findById(id: string): Promise<Booking | null>;

  // The booking's history, oldest first.
  abstract historyOf(bookingId: string): Promise<HistoryEntry[]>;

  // The guest's bookings, latest check-in first, then latest created first.
  abstract findForGuest(guestId: string): Promise<Booking[]>;

  // The pending bookings whose check-out is after the date, earliest check-in first, then earliest
  // created first.
  abstract findPendingEndingAfter(date: CalendarDate): Promise<Booking[]>;

  // The confirmed bookings whose stay covers the date's night (check-in on or before it, check-out
  // after it), earliest check-in first.
  abstract findArrivals(date: CalendarDate): Promise<Booking[]>;

  // The checked-in bookings whose check-out is after the date, earliest check-out first.
  abstract findInHouse(date: CalendarDate): Promise<Booking[]>;

  // The checked-in bookings whose check-out is on or before the date, earliest check-out first.
  abstract findDepartures(date: CalendarDate): Promise<Booking[]>;

  // Runs the work in one transaction. Throws RoomUnavailableError when the database refuses an
  // overlapping stay, and BookingBusyError when a lock wait or the transaction runs too long.
  abstract transaction<T>(work: (uow: BookingUnitOfWork) => Promise<T>): Promise<T>;
}
