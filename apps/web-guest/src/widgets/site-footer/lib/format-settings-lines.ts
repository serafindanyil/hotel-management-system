import type { PublicSettings } from '../types/public-settings';

import { SITE_FOOTER_COPY as COPY } from '../config/site-footer-copy';

const HOUR_DIGITS = 2;
const LINE_SEPARATOR = ' · ';

const formatHour = (hour: number): string => `${String(hour).padStart(HOUR_DIGITS, '0')}:00`;

const joinParts = (parts: string[]): string => parts.join(LINE_SEPARATOR);

export const formatHoursLine = ({ checkInHour, checkOutHour }: PublicSettings): string =>
  joinParts([`${COPY.checkInLabel} ${formatHour(checkInHour)}`,
    `${COPY.checkOutLabel} ${formatHour(checkOutHour)}`]);

export const formatBookingNote = ({ cancellationWindowHours }: PublicSettings): string =>
  joinParts([COPY.payAtHotel,
    `${COPY.freeCancellationPrefix} ${cancellationWindowHours}h ${COPY.freeCancellationSuffix}`]);
