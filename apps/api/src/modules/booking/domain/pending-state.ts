import type { CalendarDate } from '../../../shared/calendar-date.js';
import type { Booking } from './booking.js';
import type { BookingStatus } from './booking-status.js';

import { BookingState } from './booking-state.js';
import { CANCELLED_STATE } from './cancelled-state.js';
import { CONFIRMED_STATE } from './confirmed-state.js';
import { InvalidBookingStateError } from './errors.js';

// A booking waiting for the hotel to confirm it.
export class PendingState extends BookingState {
  status(): BookingStatus {
    return 'PENDING';
  }

  // A stay that has already ended cannot be confirmed.
  override confirm(booking: Booking, today: CalendarDate): BookingState {
    if (!today.isBefore(booking.stay.checkOut)) throw new InvalidBookingStateError(this.status());
    return CONFIRMED_STATE;
  }

  override cancel(): BookingState {
    return CANCELLED_STATE;
  }
}

export const PENDING_STATE = new PendingState();
