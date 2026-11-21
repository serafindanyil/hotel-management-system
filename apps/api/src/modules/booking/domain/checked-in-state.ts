import type { CalendarDate } from '../../../shared/calendar-date.js';
import type { Booking } from './booking.js';
import type { BookingStatus } from './booking-status.js';

import { BookingState } from './booking-state.js';
import { CHECKED_OUT_STATE } from './checked-out-state.js';

// A booking whose guest has arrived.
export class CheckedInState extends BookingState {
  status(): BookingStatus {
    return 'CHECKED_IN';
  }

  // A stay that has ended cannot be extended.
  override extend(booking: Booking, today: CalendarDate): BookingState {
    return this.extendBeforeCheckOut(booking, today);
  }

  override checkOut(): BookingState {
    return CHECKED_OUT_STATE;
  }
}

export const CHECKED_IN_STATE = new CheckedInState();
