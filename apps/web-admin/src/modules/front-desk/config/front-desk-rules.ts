import type { BookingAction, BookingStatus } from '../types/front-desk-types';

export const FRONT_DESK_STALE_TIME_MS = 60_000;

export const FRONT_DESK_DATE_PARAM = 'date';

export const DATE_INPUT_PATTERN = /^[1-9]\d{3}-\d{2}-\d{2}$/;

export const ACTION_TARGET_STATUS = {
  confirm: 'CONFIRMED',
  cancel: 'CANCELLED',
} as const satisfies Record<BookingAction, BookingStatus>;

export const BOOKING_ACTION_ORDER = [
  'confirm',
  'cancel',
] as const satisfies readonly BookingAction[];

export const PENDING_STATUS = 'PENDING' as const satisfies BookingStatus;

export const CONFLICT_STATUS = 409;

export const NOT_FOUND_STATUS = 404;

export const INVALID_STATE_CODE = 'INVALID_BOOKING_STATE';
