import { BOOKING_COPY } from '@/entities/booking';
import { formatDayMonthTime } from '@/shared/lib';

import { BOOKING_DETAILS_PAGE_COPY as COPY } from '../config/booking-details-page-copy';

const isPast = (isoInstant: string, now: number): boolean => Date.parse(isoInstant) <= now;

export const buildFreeCancellationNote = (isoInstant: string, now: number = Date.now()): string => {
  const deadline = formatDayMonthTime(isoInstant);
  if (isPast(isoInstant, now)) {
    return `${COPY.freeCancellationEndedPrefix} ${deadline}. ${COPY.contactHotel}`;
  }
  return `${BOOKING_COPY.freeCancellationPrefix} ${deadline}.`;
};
