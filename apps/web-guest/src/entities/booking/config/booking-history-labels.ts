import type { BookingHistoryEntryResponse } from '@/shared/types';
import type { BookingHistoryAction, BookingHistoryActor } from '../types/booking-view';

export const BOOKING_HISTORY_ACTION_LABELS = {
  CREATED: 'Booked',
  CONFIRMED: 'Confirmed',
  EXTENDED: 'Stay extended',
  CHECKED_IN: 'Checked in',
  CHECKED_OUT: 'Checked out',
  CANCELLED: 'Cancelled',
} as const satisfies Record<BookingHistoryAction, string>;

export const BOOKING_HISTORY_ACTORS = {
  GUEST: 'you',
  MANAGER: 'hotel',
} as const satisfies Record<BookingHistoryEntryResponse['actorRole'], BookingHistoryActor>;
