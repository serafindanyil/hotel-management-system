import type { BookingStatus } from './booking-status.js';

import { BookingState } from './booking-state.js';

// A booking waiting for the hotel to confirm it.
export class PendingState extends BookingState {
  status(): BookingStatus {
    return 'PENDING';
  }
}

export const PENDING_STATE = new PendingState();
