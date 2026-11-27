import type { QueryStatus } from '@tanstack/react-query';

import type { PageHeading } from '@/shared/types';

import type {
  BookingAction,
  FrontDeskBooking,
  FrontDeskLists,
  FrontDeskSection,
} from './front-desk-types';

export type FrontDeskTableProps = {
  bookings: FrontDeskBooking[];
  actions: readonly BookingAction[];
  heading: string;
  emptyLabel: string;
};

export type FrontDeskRowActionsProps = {
  booking: FrontDeskBooking;
  actions: readonly BookingAction[];
};

export type FrontDeskSectionViewProps = { section: FrontDeskSection; bookings: FrontDeskBooking[] };

export type FrontDeskContentProps = {
  status: QueryStatus;
  lists: FrontDeskLists | undefined;
  onRetry: () => void;
};

export type FrontDeskDateFieldProps = { date: string; onChange: (date: string) => void };

export type FrontDeskBoardProps = { heading: PageHeading };
