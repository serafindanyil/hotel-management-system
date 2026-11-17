import type { Booking } from './booking.js';

// The writes of one transaction; each runs on it, so all of them commit or none does.
export interface BookingUnitOfWork {
  // Locks the guest's row, so concurrent bookings of one guest run one after another,
  // and counts the guest's bookings waiting for confirmation.
  lockGuestAndCountPending(guestId: string): Promise<number>;

  // Stores a new booking with its lines and its unsaved history.
  insert(booking: Booking): Promise<void>;
}

export abstract class BookingRepository {
  // Runs the work in one transaction. Throws RoomUnavailableError when the database refuses an
  // overlapping stay, and BookingBusyError when a lock wait or the transaction runs too long.
  abstract transaction<T>(work: (uow: BookingUnitOfWork) => Promise<T>): Promise<T>;
}
