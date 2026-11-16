import { buildPrivatePageMetadata } from '@/shared/lib';

export const MY_BOOKINGS_PAGE_COPY = {
  title: 'My bookings',
  bookRoom: 'Book a room',
} as const;

export const MY_BOOKINGS_METADATA = buildPrivatePageMetadata(MY_BOOKINGS_PAGE_COPY.title);
