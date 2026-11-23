import type { DetailKind } from '../types/navigation-types';

export const DETAIL_ROUTE_PATTERN = /^\/(rooms|bookings)\/([^/]+)$/;

export const DETAIL_KINDS: Readonly<Record<string, DetailKind>> = {
  rooms: 'room',
  bookings: 'booking',
};

export const DETAIL_ID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
