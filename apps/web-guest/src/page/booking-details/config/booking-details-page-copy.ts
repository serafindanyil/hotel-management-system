import { buildPrivatePageMetadata } from '@/shared/lib';

export const BOOKING_DETAILS_PAGE_COPY = {
  backLink: 'Back to my bookings',
  headingPrefix: 'Booking for',
  referenceLabel: 'Booking reference',
  copyReference: 'Copy',
  manageHeading: 'Manage stay',
  extendStay: 'Extend stay',
  cancelBooking: 'Cancel booking',
} as const;

export const BOOKING_DETAILS_METADATA = buildPrivatePageMetadata('Booking details');
