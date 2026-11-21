import type { CalendarDate } from '../../../shared/calendar-date.js';
import type { Booking } from './booking.js';
import type { Actor, BookingStatus } from './booking-status.js';
import type { CancellationPolicy } from './cancellation-policy.js';

import { BookingState } from './booking-state.js';
import { CANCELLED_STATE } from './cancelled-state.js';
import { CHECKED_IN_STATE } from './checked-in-state.js';
import { CancellationClosedError, InvalidBookingStateError } from './errors.js';

// A booking the hotel accepted; a guest may cancel it only before the cancellation window closes.
export class ConfirmedState extends BookingState {
  status(): BookingStatus {
    return 'CONFIRMED';
  }

  override cancel(
    booking: Booking,
    actor: Actor,
    now: Date,
    policy: CancellationPolicy,
  ): BookingState {
    if (actor.role === 'GUEST' && !policy.guestMayCancel(booking.stay.checkIn, now)) {
      throw new CancellationClosedError(policy.windowHours);
    }
    return CANCELLED_STATE;
  }

  // A stay that has ended cannot be extended.
  override extend(booking: Booking, today: CalendarDate): BookingState {
    if (!today.isBefore(booking.stay.checkOut)) throw new InvalidBookingStateError(this.status());
    return this;
  }

  // Check-in is open from the check-in date to the day before the check-out.
  override checkIn(booking: Booking, today: CalendarDate): BookingState {
    const { checkIn, checkOut } = booking.stay;
    if (today.isBefore(checkIn) || !today.isBefore(checkOut)) {
      throw new InvalidBookingStateError(
        this.status(),
        `Check-in is open from ${checkIn.toString()} to ${checkOut.addDays(-1).toString()}.`,
      );
    }
    return CHECKED_IN_STATE;
  }
}

export const CONFIRMED_STATE = new ConfirmedState();
