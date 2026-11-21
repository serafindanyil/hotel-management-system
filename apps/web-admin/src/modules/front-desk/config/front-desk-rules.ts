import type { BookingAction, BookingStatus } from '../types/front-desk-types';

import { CONFIRM_ENDED_STAY_COPY } from './front-desk-copy';

export const FRONT_DESK_STALE_TIME_MS = 60_000;

export const FRONT_DESK_DATE_PARAM = 'date';

export const DATE_INPUT_PATTERN = /^[1-9]\d{3}-\d{2}-\d{2}$/;

export const ACTION_TARGET_STATUS = {
  confirm: 'CONFIRMED',
  cancel: 'CANCELLED',
  checkIn: 'CHECKED_IN',
  checkOut: 'CHECKED_OUT',
} as const satisfies Record<BookingAction, BookingStatus>;

type StayRefusal = { status: BookingStatus; message?: string };

export const STAY_REFUSAL: Partial<Record<BookingAction, StayRefusal>> = {
  confirm: { status: 'PENDING', message: CONFIRM_ENDED_STAY_COPY },
  // The API's check-in refusal names the arrival window, so its own message is shown.
  checkIn: { status: 'CONFIRMED' },
};

export const CONFLICT_STATUS = 409;

export const INVALID_STATE_CODE = 'INVALID_BOOKING_STATE';
