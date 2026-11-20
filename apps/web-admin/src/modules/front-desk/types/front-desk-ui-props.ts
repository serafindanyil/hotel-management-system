import type { QueryStatus } from '@tanstack/react-query';

import type { BookingAction, FrontDeskBooking } from './front-desk-types';

export type FrontDeskTableProps = { bookings: FrontDeskBooking[] };

export type FrontDeskRowProps = { booking: FrontDeskBooking };

export type BookingActionButtonProps = { booking: FrontDeskBooking; action: BookingAction };

export type FrontDeskContentProps = {
  status: QueryStatus;
  bookings: FrontDeskBooking[];
  onRetry: () => void;
};

export type FrontDeskDateFieldProps = { date: string; onChange: (date: string) => void };
