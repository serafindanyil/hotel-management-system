import type { ChargeUnit } from '@/entities/booking';

import type { ExtraGroupKey } from '../types/booking-panel-view';

export const BOOKING_PANEL_ID = 'booking-panel';

export const BOOKING_PANEL_COPY = {
  panelLabel: 'Booking summary',
  extrasHeading: 'Extras',
  priceHeading: 'Price',
  chooseDates: 'Choose your dates to see the total.',
  totalLabel: 'Total',
  bookNow: 'Book now',
  mobileBook: 'Book',
  mobileFromPrefix: 'from',
  mobileInclExtras: 'incl. extras',
  perNight: '/ night',
  noPayment: 'No payment now. You pay at the hotel.',
  cancellationPrefix: 'Free cancellation until',
  cancellationSuffix: 'before check-in.',
  hourSingular: 'hour',
  hourPlural: 'hours',
  confirmedHeading: 'Your booking is confirmed',
  referenceLabel: 'Booking reference',
  extrasSummaryPrefix: 'Extras:',
  noExtrasSummary: 'No extras',
  payNotePrefix: 'Pay at the hotel when you arrive. Check-in from',
  goToBookings: 'Go to my bookings',
} as const;

export const EXTRA_UNIT_LABELS = { night: 'night', stay: 'stay' } as const satisfies Record<ChargeUnit, string>;

export const EXTRA_GROUP_KEYS = ['meals', 'shuttle', 'spa'] as const satisfies readonly ExtraGroupKey[];

export const EXTRA_GROUP_LABELS = {
  meals: 'Meals',
  shuttle: 'Shuttle',
  spa: 'Spa',
} as const satisfies Record<ExtraGroupKey, string>;
