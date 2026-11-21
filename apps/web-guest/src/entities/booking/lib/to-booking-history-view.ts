import type { BookingHistoryEntryResponse } from '@/shared/types';
import type { BookingHistoryView } from '../types/booking-view';

import { formatInstantWithYear } from '@/shared/lib';

import { BOOKING_HISTORY_ACTION_LABELS, BOOKING_HISTORY_ACTORS } from '../config/booking-history-labels';

export const toBookingHistoryView = (entry: BookingHistoryEntryResponse): BookingHistoryView => ({
  action: BOOKING_HISTORY_ACTION_LABELS[entry.action],
  who: BOOKING_HISTORY_ACTORS[entry.actorRole],
  at: formatInstantWithYear(entry.at),
});
