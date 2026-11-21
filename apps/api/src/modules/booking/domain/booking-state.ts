import type { CalendarDate } from '../../../shared/calendar-date.js';
import type { Booking } from './booking.js';
import type { Actor, BookingStatus } from './booking-status.js';
import type { CancellationPolicy } from './cancellation-policy.js';

import { InvalidBookingStateError } from './errors.js';

// One step of a booking's life; every action a status does not allow is refused here.
export abstract class BookingState {
  abstract status(): BookingStatus;

  confirm(booking: Booking, today: CalendarDate): BookingState;
  confirm(): BookingState {
    throw new InvalidBookingStateError(this.status());
  }

  cancel(booking: Booking, actor: Actor, now: Date, policy: CancellationPolicy): BookingState;
  cancel(): BookingState {
    throw new InvalidBookingStateError(this.status());
  }

  extend(booking: Booking, today: CalendarDate): BookingState;
  extend(): BookingState {
    throw new InvalidBookingStateError(this.status());
  }

  checkIn(booking: Booking, today: CalendarDate): BookingState;
  checkIn(): BookingState {
    throw new InvalidBookingStateError(this.status());
  }

  checkOut(booking: Booking): BookingState;
  checkOut(): BookingState {
    throw new InvalidBookingStateError(this.status());
  }

  // A stay that has ended cannot be extended: the state stays, or the action is refused.
  protected extendBeforeCheckOut(booking: Booking, today: CalendarDate): BookingState {
    if (!today.isBefore(booking.stay.checkOut)) throw new InvalidBookingStateError(this.status());
    return this;
  }
}
