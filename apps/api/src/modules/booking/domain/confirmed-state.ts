import type { Booking } from './booking.js';
import type { Actor, BookingStatus } from './booking-status.js';
import type { CancellationPolicy } from './cancellation-policy.js';

import { BookingState } from './booking-state.js';
import { CANCELLED_STATE } from './cancelled-state.js';
import { CancellationClosedError } from './errors.js';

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
}

export const CONFIRMED_STATE = new ConfirmedState();
