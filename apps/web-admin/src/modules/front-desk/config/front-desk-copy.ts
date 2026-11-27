import type { BookingAction, BookingActionCopy } from '../types/front-desk-types';

export const FRONT_DESK_COPY = {
  loading: 'Loading bookings…',
  errorTitle: 'The bookings could not be loaded. Please try again.',
  retry: 'Try again',
  dateLabel: 'Show bookings ending after',
  noGuest: '—',
  viewDetails: 'View details',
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
    status: 'Status',
    created: 'Requested',
    actions: 'Actions',
  },
} as const;

export const FRONT_DESK_DIALOG_COPY = {
  dismiss: 'Back',
  working: 'Working…',
} as const;

export const FRONT_DESK_ERROR_FALLBACK = 'Something went wrong. Please try again.';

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
  checkIn: {
    label: 'Check in',
    title: 'Check this guest in?',
    confirm: 'Check in',
    done: 'Guest checked in',
    describe: (summary) => `The guest arrives for ${summary} and the booking becomes checked in.`,
  },
  checkOut: {
    label: 'Check out',
    title: 'Check this guest out?',
    confirm: 'Check out',
    done: 'Guest checked out',
    describe: (summary) => `The stay for ${summary} ends and the booking becomes checked out.`,
  },
} as const satisfies Record<BookingAction, BookingActionCopy>;

export const CONFIRM_ENDED_STAY_COPY = "This stay has already ended and can't be confirmed.";
