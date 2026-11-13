import { buildPrivatePageMetadata } from '@/shared/lib';

export const ROOM_DETAILS_PAGE_COPY = {
  breadcrumbLabel: 'Breadcrumb',
  rooms: 'Rooms',
  loading: 'Loading the room',
  noPayment: 'No payment now. You pay at the hotel.',
  cancellationPrefix: 'Free cancellation until',
  cancellationSuffix: 'before check-in.',
  hourSingular: 'hour',
  hourPlural: 'hours',
  notAvailableTitle: 'This room is not available.',
  notAvailableText: 'It may have been withdrawn from sale. Browse the other rooms instead.',
  seeOtherRooms: 'See other rooms',
  goHome: 'Go to home',
  errorTitle: 'We could not load this room',
  errorText: 'Please try again. If it keeps happening, try again in a few minutes.',
  tryAgain: 'Try again',
  metadataNotAvailable: 'Room not available',
} as const;

export const ROOM_NOT_AVAILABLE_METADATA = buildPrivatePageMetadata(
  ROOM_DETAILS_PAGE_COPY.metadataNotAvailable,
);

export const ROOM_FETCH_TIMEOUT_MS = 10_000;
export const SETTINGS_STALE_TIME_MS = 60_000;
export const META_DESCRIPTION_LENGTH = 155;
export const NOT_FOUND_STATUS = 404;
