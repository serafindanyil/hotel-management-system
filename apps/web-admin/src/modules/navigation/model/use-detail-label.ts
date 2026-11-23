import type { DetailKind } from '../types/navigation-types';

import { useQuery } from '@tanstack/react-query';

import { bookingDetailsQueryOptions } from '@/modules/bookings';
import { adminRoomQueryOptions } from '@/modules/rooms';

import { formatDetailLabel } from '../lib/format-detail-label';
import { matchDetailPath } from '../lib/match-detail-path';

const readValidId = (kind: DetailKind, pathname: string): string => {
  const detail = matchDetailPath(pathname);
  return detail?.kind === kind && detail.isValidId ? detail.id : '';
};

export const useDetailLabel = (pathname: string): string | undefined => {
  const detail = matchDetailPath(pathname);
  const room = useQuery({
    ...adminRoomQueryOptions(readValidId('room', pathname)),
    enabled: false,
  });
  const booking = useQuery({
    ...bookingDetailsQueryOptions(readValidId('booking', pathname)),
    enabled: false,
  });

  if (!detail) return undefined;
  return formatDetailLabel(
    detail.kind,
    detail.kind === 'room' ? room.data?.number : booking.data?.room.number,
  );
};
