import { formatDayMonth } from '@/shared/lib';

import { EXTEND_BOOKING_COPY as COPY } from '../config/extend-booking-copy';

export const buildExtendedMessage = (newCheckOut: string): string =>
  `${COPY.extendedPrefix} ${formatDayMonth(newCheckOut)}.`;
