import type { BookingStatus } from '@/entities/booking';

export const CANCELLABLE_STATUSES = {
  PENDING: true,
  CONFIRMED: true,
  CHECKED_IN: false,
  CHECKED_OUT: false,
  CANCELLED: false,
} as const satisfies Record<BookingStatus, boolean>;

export const INVALID_BOOKING_STATE_CODE = 'INVALID_BOOKING_STATE';
export const CANCELLED_STATUS = 'CANCELLED' satisfies BookingStatus;
export const FALLBACK_ERROR_MESSAGE = 'Something went wrong. Please try again.';
