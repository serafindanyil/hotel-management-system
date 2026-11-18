import type { BookingStatus } from './booking-status.js';

import { BookingState } from './booking-state.js';

// A booking that was cancelled; nothing more can be done to it.
export class CancelledState extends BookingState {
  status(): BookingStatus {
    return 'CANCELLED';
  }
}

export const CANCELLED_STATE = new CancelledState();
