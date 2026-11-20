import type { ServiceKind, ServiceUnit } from '../types/booking-panel-view';

export const BOOKING_PANEL_ID = 'booking-panel';

export const BOOKING_PANEL_COPY = {
  panelLabel: 'Booking summary',
  extrasHeading: 'Extras',
  guestsLabel: 'Guests',
  guestsDecrease: 'Fewer guests',
  guestsIncrease: 'More guests',
  priceHeading: 'Price',
  chooseDates: 'Choose your dates to see the total.',
  fixChoices: 'Change your choices to see the total.',
  updating: 'Updating…',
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
  servicesError: 'We could not load the extras.',
  quoteError: 'We could not calculate the price.',
  tryAgain: 'Try again',
  heldRoom: 'You already hold this room for these dates',
  viewHeldBooking: 'View your booking',
  takenRoom: 'This room was just taken for these dates',
  seeFreeRooms: 'See rooms for these dates',
  genericError: 'Something went wrong. Please try again.',
} as const;

export const SERVICE_UNIT_LABELS = {
  PER_NIGHT: 'night',
  PER_STAY: 'stay',
} as const satisfies Record<ServiceUnit, string>;

export const SERVICE_GROUP_KINDS = [
  'MEALS',
  'TRANSFER',
  'SPA',
] as const satisfies readonly ServiceKind[];

export const SERVICE_GROUP_LABELS = {
  MEALS: 'Meals',
  TRANSFER: 'Shuttle',
  SPA: 'Spa',
} as const satisfies Record<ServiceKind, string>;
