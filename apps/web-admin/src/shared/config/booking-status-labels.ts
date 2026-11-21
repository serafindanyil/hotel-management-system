import type { BookingResponse } from '@/shared/types';

export const BOOKING_STATUS_LABELS = {
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  CHECKED_IN: 'Checked in',
  CHECKED_OUT: 'Checked out',
  CANCELLED: 'Cancelled',
} as const satisfies Record<BookingResponse['status'], string>;
