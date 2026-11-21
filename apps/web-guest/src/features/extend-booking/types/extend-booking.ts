import type { BookingView } from '@/entities/booking';
import type { CalendarDayRules, MonthLimits, ViewedMonth } from '@/shared/ui';

export type ExtendBookingTarget = Pick<
  BookingView,
  'id' | 'checkIn' | 'checkOut' | 'nights' | 'totalMinor'
>;

export type ExtendFailure =
  | { kind: 'signIn' }
  | { kind: 'closed' }
  | { kind: 'taken' }
  | { kind: 'refused'; message: string }
  | { kind: 'retry'; message: string };

export type BlockingExtendFailure = Extract<ExtendFailure, { kind: 'signIn' | 'closed' }>;

export type ExtendNotice = { message: string; canRetry: boolean };

export type ExtendRange = { min: string; max: string };

export type ExtendSummary = {
  addedNights: number;
  newTotalMinor: number;
  differenceMinor: number;
};

export type ExtensionQuoteInput = { bookingId: string; newCheckOut: string };

export type ExtendStayButtonProps = { booking: ExtendBookingTarget; signInHref: string };

export type ExtendDialogState = {
  isOpen: boolean;
  isLimitReached: boolean;
  isPending: boolean;
  isQuoting: boolean;
  canConfirm: boolean;
  pickedDate: string;
  viewedMonth: ViewedMonth;
  monthLimits: MonthLimits;
  dayRules: CalendarDayRules;
  isPreviousDisabled: boolean;
  isNextDisabled: boolean;
  summary: ExtendSummary | null;
  notice: ExtendNotice | null;
};

export type ExtendDialogActions = {
  handleOpen: () => void;
  handleClose: () => void;
  handleConfirm: () => void;
  handleDayPick: (iso: string) => void;
  handleMonthShift: (delta: number) => void;
};

export type ExtendStayDialogProps = {
  currentCheckOut: string;
  state: ExtendDialogState;
  actions: ExtendDialogActions;
};

export type PriceLineProps = { label: string; value: string | null; isLoading: boolean };

export type ExtendPriceLinesProps = { summary: ExtendSummary | null; isLoading: boolean };
