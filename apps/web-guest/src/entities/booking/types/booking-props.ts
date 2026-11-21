import type {
  BookingCategory,
  BookingCharge,
  BookingHistoryView,
  BookingStatus,
  BookingView,
} from './booking-view';

export type BookingCardProps = { booking: BookingView };

export type BookingCategoryChipProps = { category: BookingCategory; className?: string };

export type BookingExtrasPillsProps = { charges: readonly BookingCharge[]; className?: string };

export type BookingStatusBadgeProps = { status: BookingStatus; className?: string };

export type BookingStayMomentProps = { isoDate: string; time: string; prefix: string };

export type BookingStayProps = { booking: BookingView };

export type BookingPriceProps = { booking: BookingView };

export type BookingHistoryProps = { entries: readonly BookingHistoryView[] };
