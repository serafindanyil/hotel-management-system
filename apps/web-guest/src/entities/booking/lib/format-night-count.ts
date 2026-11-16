import { pluralize } from '@/shared/lib';

import { BOOKING_COPY } from '../config/booking-copy';

export const formatNightCount = (nights: number): string =>
  `${nights} ${pluralize(nights, BOOKING_COPY.nightSingular, BOOKING_COPY.nightPlural)}`;
