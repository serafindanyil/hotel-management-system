import { buildPrivatePageMetadata } from '@/shared/lib';

export const BOOKING_DETAILS_PAGE_COPY = {
  backLink: 'Back to my bookings',
  headingPrefix: 'Booking for',
  referenceLabel: 'Booking reference',
  copyReference: 'Copy',
  manageHeading: 'Manage stay',
  freeCancellationEndedPrefix: 'Cancellation is no longer free: the free period ended on',
  contactHotel: 'Please contact the hotel.',
  loading: 'Loading your booking',
  error: 'We could not load your booking. Please try again.',
  tryAgain: 'Try again',
} as const;

export const BOOKING_DETAILS_METADATA = buildPrivatePageMetadata('Booking details');
