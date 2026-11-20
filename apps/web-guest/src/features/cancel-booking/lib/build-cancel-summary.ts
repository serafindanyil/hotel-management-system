import type { CancelBookingTarget } from '../types/cancel-booking';

import { formatStayRange } from '@/shared/lib';

import { CANCEL_BOOKING_COPY } from '../config/cancel-booking-copy';

export const buildCancelSummary = ({ roomTitle, checkIn, checkOut }: CancelBookingTarget): string =>
  `${roomTitle}${CANCEL_BOOKING_COPY.summarySeparator}${formatStayRange(checkIn, checkOut)}`;
