import type { BookingStatus, BookingStatusView } from '../types/booking-view';

export const BOOKING_STATUS_VIEWS = {
  PENDING: {
    label: 'Waiting for confirmation',
    icon: 'clock',
    className: 'bg-secondary-200 text-neutral-400',
    iconClassName: 'text-secondary-500',
  },
  CONFIRMED: {
    label: 'Confirmed',
    icon: 'circleCheck',
    className: 'bg-secondary-100 text-neutral-400',
    iconClassName: 'text-primary-300',
  },
  CHECKED_IN: {
    label: 'Checked in',
    icon: 'key',
    className: 'bg-primary-300 text-surface-100',
    iconClassName: 'text-surface-100',
  },
  CHECKED_OUT: {
    label: 'Checked out',
    icon: 'doorOpen',
    className: 'bg-neutral-100 text-neutral-400',
    iconClassName: 'text-neutral-300',
  },
  CANCELLED: {
    label: 'Cancelled',
    icon: 'circleX',
    className: 'border border-neutral-200 bg-surface-100 text-neutral-300',
    iconClassName: 'text-neutral-300',
  },
} as const satisfies Record<BookingStatus, BookingStatusView>;
