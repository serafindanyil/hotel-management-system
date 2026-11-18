import type { BookingStatus } from './booking-status.js';

import { BookingState } from './booking-state.js';

// A booking whose guest has arrived.
export class CheckedInState extends BookingState {
  status(): BookingStatus {
    return 'CHECKED_IN';
  }
}

export const CHECKED_IN_STATE = new CheckedInState();
