import type { BookingStatus } from './booking-status.js';

import { BookingState } from './booking-state.js';

// A booking whose stay is over.
export class CheckedOutState extends BookingState {
  status(): BookingStatus {
    return 'CHECKED_OUT';
  }
}

export const CHECKED_OUT_STATE = new CheckedOutState();
