import type { BookingHistoryEntryResponse, BookingResponse, BookingServiceResponse } from '@/shared/types';
import type { IconName } from '@/shared/ui';

export type BookingStatus = BookingResponse['status'];

export type ChargeUnit = 'night' | 'stay';

export type BookingCategory = BookingResponse['room']['category'];

export type ChargeKind = BookingServiceResponse['kind'];

export type BookingCharge = {
  id: string;
  kind: ChargeKind;
  label: string;
  unit: ChargeUnit;
  unitPriceMinor: number;
  amountMinor: number;
};

export type BookingView = {
  id: string;
  reference: string;
  roomId: string;
  roomTitle: string;
  category: BookingCategory;
  photoSrc?: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  nights: number;
  status: BookingStatus;
  nightlyPriceMinor: number;
  totalMinor: number;
  charges: readonly BookingCharge[];
  freeCancellationUntil: string | null;
};

export type BookingHistoryAction = BookingHistoryEntryResponse['action'];

export type BookingHistoryActor = 'you' | 'hotel';

export type BookingHistoryView = {
  action: string;
  who: BookingHistoryActor;
  at: string;
};

export type BookingDetailsView = BookingView & { history: readonly BookingHistoryView[] };

export type PriceLine = { label: string; detail: string; amountMinor: number };

export type BookingStatusView = {
  label: string;
  icon: IconName;
  className: string;
  iconClassName: string;
};

export type BookingsState = {
  bookings: readonly BookingView[];
  isPending: boolean;
  isError: boolean;
};

export type BookingState = {
  booking: BookingDetailsView | undefined;
  isPending: boolean;
  isError: boolean;
  isNotFound: boolean;
};
