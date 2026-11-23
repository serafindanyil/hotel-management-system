import type { DetailKind } from '../types/navigation-types';

import { NAVIGATION_COPY } from '../config/navigation-copy';

export const formatDetailLabel = (kind: DetailKind, roomNumber: string | undefined): string => {
  const base = kind === 'room' ? NAVIGATION_COPY.roomCrumb : NAVIGATION_COPY.bookingCrumb;
  if (!roomNumber) return base;
  return kind === 'room'
    ? `${base} ${roomNumber}`
    : `${base} · ${NAVIGATION_COPY.roomCrumb} ${roomNumber}`;
};
