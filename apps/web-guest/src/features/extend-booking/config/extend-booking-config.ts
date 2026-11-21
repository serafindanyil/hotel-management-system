import type { BookingStatus } from '@/entities/booking';

export const EXTENDABLE_STATUSES = {
  PENDING: false,
  CONFIRMED: true,
  CHECKED_IN: true,
  CHECKED_OUT: false,
  CANCELLED: false,
} as const satisfies Record<BookingStatus, boolean>;

export const EXTENSION_QUOTE_OPERATION = 'bookingsExtensionQuote';
export const EXTENSION_QUOTE_STALE_TIME_MS = 30_000;
export const MAX_STAY_NIGHTS = 30;
export const INVALID_BOOKING_STATE_CODE = 'INVALID_BOOKING_STATE';
export const ROOM_UNAVAILABLE_CODE = 'ROOM_UNAVAILABLE';
