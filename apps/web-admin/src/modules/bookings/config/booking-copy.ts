import type {
  BookingHistoryAction,
  BookingHistoryRole,
  BookingServiceUnit,
} from '../types/booking-types';

export const BOOKING_DETAILS_COPY = {
  loading: 'Loading the booking…',
  errorTitle: 'The booking could not be loaded. Please try again.',
  retry: 'Try again',
  notFound: 'Booking not found',
  noValue: '—',
  noServices: 'No extra services',
  noHistory: 'No history yet',
  servicesHeading: 'Services',
  historyHeading: 'History',
  nights: (count: number) => `${count} ${count === 1 ? 'night' : 'nights'}`,
  stay: ({ checkIn, checkOut, nights }: { checkIn: string; checkOut: string; nights: string }) =>
    `${checkIn} → ${checkOut} (${nights})`,
  facts: {
    guest: 'Guest',
    stay: 'Stay',
    guests: 'Guests',
    nightlyRate: 'Nightly rate',
    total: 'Total',
    created: 'Requested',
  },
  serviceColumns: {
    name: 'Service',
    unitPrice: 'Unit price',
    amount: 'Amount',
  },
  historyColumns: {
    action: 'Action',
    role: 'Role',
    actorId: 'User id',
    at: 'Date and time',
  },
} as const;

export const SERVICE_UNIT_LABELS = {
  PER_NIGHT: 'per night',
  PER_STAY: 'per stay',
} as const satisfies Record<BookingServiceUnit, string>;

export const HISTORY_ACTION_LABELS = {
  CREATED: 'Created',
  CONFIRMED: 'Confirmed',
  EXTENDED: 'Stay extended',
  CHECKED_IN: 'Checked in',
  CHECKED_OUT: 'Checked out',
  CANCELLED: 'Cancelled',
} as const satisfies Record<BookingHistoryAction, string>;

export const HISTORY_ROLE_LABELS = {
  GUEST: 'guest',
  MANAGER: 'manager',
} as const satisfies Record<BookingHistoryRole, string>;
