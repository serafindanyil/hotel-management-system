import type { QueryStatus } from '@tanstack/react-query';

import type {
  BookingAction,
  FrontDeskBooking,
  FrontDeskLists,
  FrontDeskSection,
} from './front-desk-types';

export type FrontDeskTableProps = {
  bookings: FrontDeskBooking[];
  actions: readonly BookingAction[];
};

export type FrontDeskRowProps = { booking: FrontDeskBooking; actions: readonly BookingAction[] };

export type FrontDeskSectionViewProps = { section: FrontDeskSection; bookings: FrontDeskBooking[] };

export type BookingActionButtonProps = { booking: FrontDeskBooking; action: BookingAction };

export type FrontDeskContentProps = {
  status: QueryStatus;
  lists: FrontDeskLists | undefined;
  onRetry: () => void;
};

export type FrontDeskDateFieldProps = { date: string; onChange: (date: string) => void };
