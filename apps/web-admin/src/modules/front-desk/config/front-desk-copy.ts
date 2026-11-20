import type { BookingAction, BookingActionCopy, BookingStatus } from '../types/front-desk-types';

export const FRONT_DESK_COPY = {
  loading: 'Loading bookings…',
  empty: 'No pending bookings for this date.',
  errorTitle: 'The bookings could not be loaded. Please try again.',
  retry: 'Try again',
  dateLabel: 'Show bookings ending after',
  noGuest: '—',
  stayEnded: "This stay has already ended and can't be confirmed.",
  nowStatus: (statusLabel: string) => `This booking is now ${statusLabel}`,
  stay: ({ checkIn, checkOut, nights }: { checkIn: string; checkOut: string; nights: number }) =>
    `${checkIn} → ${checkOut} (${nights} ${nights === 1 ? 'night' : 'nights'})`,
  summary: ({
    roomNumber,
    checkIn,
    checkOut,
    guest,
  }: {
    roomNumber: string;
    checkIn: string;
    checkOut: string;
    guest: string;
  }) => `room ${roomNumber}, ${checkIn} to ${checkOut}, guest ${guest}`,
  columns: {
    guest: 'Guest',
    room: 'Room',
    stay: 'Stay',
    guests: 'Guests',
    total: 'Total',
    created: 'Requested',
    actions: 'Actions',
  },
} as const;

export const FRONT_DESK_DIALOG_COPY = {
  dismiss: 'Close',
  working: 'Working…',
} as const;

export const FRONT_DESK_ERROR_FALLBACK = 'Something went wrong. Please try again.';

export const BOOKING_STATUS_LABELS = {
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  CHECKED_IN: 'Checked in',
  CHECKED_OUT: 'Checked out',
  CANCELLED: 'Cancelled',
} as const satisfies Record<BookingStatus, string>;

export const BOOKING_ACTION_COPY = {
  confirm: {
    label: 'Confirm',
    title: 'Confirm this booking?',
    confirm: 'Confirm booking',
    done: 'Booking confirmed',
    describe: (summary) => `The guest's request for ${summary} becomes confirmed.`,
  },
  cancel: {
    label: 'Cancel',
    title: 'Cancel this booking?',
    confirm: 'Cancel booking',
    done: 'Booking cancelled',
    describe: (summary) =>
      `The guest's request for ${summary} is cancelled and the room is released.`,
  },
} as const satisfies Record<BookingAction, BookingActionCopy>;
