import { MAX_STAY_NIGHTS } from './extend-booking-config';

export const EXTEND_BOOKING_COPY = {
  trigger: 'Extend stay',
  dialogTitle: 'Extend your stay',
  currentCheckOut: 'Current check-out:',
  newCheckOutLabel: 'New check-out date',
  pickPlaceholder: 'Select a date',
  addedNights: 'Added nights:',
  newTotal: 'New total:',
  difference: 'Difference:',
  noValue: '—',
  confirm: 'Extend stay',
  confirming: 'Extending…',
  keep: 'Keep current dates',
  extendedPrefix: 'Your stay is extended to',
  maxNights: `A stay can be at most ${MAX_STAY_NIGHTS} nights.`,
  fallbackError: 'Something went wrong. Please try again.',
  closedNow: "This booking can't be extended now.",
  roomTaken:
    'The room is already booked for some of these nights. Your booking stays as it was. Try an earlier date.',
} as const;
