import type { IconName } from '@/shared/ui';

export type BookingStatus = 'CONFIRMED' | 'CHECKED_IN' | 'CHECKED_OUT' | 'CANCELLED';

export type ChargeUnit = 'night' | 'stay';

export type BookingCategory = 'ECONOMY' | 'STANDARD' | 'LUXURY';

export type ChargeKind = 'MEALS' | 'TRANSFER' | 'SPA';

export type StayCharge = { label: string; unit: ChargeUnit; unitPriceMinor: number };

export type BookingCharge = StayCharge & { kind: ChargeKind };

export type BookingView = {
  id: string;
  reference: string;
  roomId: string;
  roomTitle: string;
  category: BookingCategory;
  photoSrc: string;
  checkIn: string;
  checkOut: string;
  status: BookingStatus;
  nightlyPriceMinor: number;
  charges: readonly BookingCharge[];
  freeCancellationUntil: string | null;
};

export type QuoteLine = { label: string; detail: string; amountMinor: number };

export type StayQuote = { nights: number; lines: readonly QuoteLine[]; totalMinor: number };

export type BookingStatusView = {
  label: string;
  icon: IconName;
  className: string;
  iconClassName: string;
};
