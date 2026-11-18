import type { BookingState } from './booking-state.js';
import type { BookingStatus } from './booking-status.js';

import { CANCELLED_STATE } from './cancelled-state.js';
import { CHECKED_IN_STATE } from './checked-in-state.js';
import { CHECKED_OUT_STATE } from './checked-out-state.js';
import { CONFIRMED_STATE } from './confirmed-state.js';
import { PENDING_STATE } from './pending-state.js';

const STATES: Record<BookingStatus, BookingState> = {
  PENDING: PENDING_STATE,
  CONFIRMED: CONFIRMED_STATE,
  CHECKED_IN: CHECKED_IN_STATE,
  CHECKED_OUT: CHECKED_OUT_STATE,
  CANCELLED: CANCELLED_STATE,
};

// The state object that stands for a stored status.
export const stateFor = (status: BookingStatus): BookingState => STATES[status];
