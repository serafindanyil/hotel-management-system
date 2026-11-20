import { pluralize } from '@/shared/lib';

import { BOOKING_COPY } from '../config/booking-copy';

export const formatGuestCount = (guests: number): string =>
  `${guests} ${pluralize(guests, BOOKING_COPY.guestSingular, BOOKING_COPY.guestPlural)}`;
