import type { FrontDeskBookingResponse, FrontDeskResponse } from '@/shared/types';

export type FrontDeskBooking = FrontDeskBookingResponse;

export type BookingStatus = FrontDeskBooking['status'];

export type BookingAction = 'confirm' | 'cancel' | 'checkIn' | 'checkOut';

export type FrontDeskSectionKey = Exclude<keyof FrontDeskResponse, 'date'>;

export type FrontDeskLists = Pick<FrontDeskResponse, FrontDeskSectionKey>;

export type FrontDeskSection = {
  key: FrontDeskSectionKey;
  heading: string;
  empty: string;
  actions: readonly BookingAction[];
};

export type BookingActionCopy = {
  label: string;
  title: string;
  confirm: string;
  done: string;
  describe: (summary: string) => string;
};

export type BookingActionOutcome =
  { kind: 'done' } | { kind: 'changed'; message: string } | { kind: 'failed'; message: string };

export type BuildBookingConfirmOptions = {
  booking: FrontDeskBooking;
  action: BookingAction;
  state: { openAction: BookingAction | null; isPending: boolean };
  actions: {
    openChange: (action: BookingAction, open: boolean) => void;
    confirm: (action: BookingAction) => void;
  };
};
