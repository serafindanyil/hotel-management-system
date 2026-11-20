import type { FrontDeskBookingResponse } from '@/shared/types';

export type FrontDeskBooking = FrontDeskBookingResponse;

export type BookingStatus = FrontDeskBooking['status'];

export type BookingAction = 'confirm' | 'cancel';

export type BookingActionCopy = {
  label: string;
  title: string;
  confirm: string;
  done: string;
  describe: (summary: string) => string;
};

export type BookingActionOutcome =
  { kind: 'done' } | { kind: 'changed'; message: string } | { kind: 'failed'; message: string };
