import type { SearchDates } from '@/features/search-dates';

import type { QuoteResponse, ServiceResponse } from '@/shared/types';

export type ServiceKind = ServiceResponse['kind'];

export type ServiceUnit = ServiceResponse['unit'];

export type ServiceGroup = {
  kind: ServiceKind;
  label: string;
  services: readonly ServiceResponse[];
};

export type ServicesState = {
  groups: readonly ServiceGroup[];
  isPending: boolean;
  isError: boolean;
};

export type QuoteState = {
  quote: QuoteResponse | null;
  isLoading: boolean;
  isUpdating: boolean;
  isError: boolean;
  ruleMessage: string | null;
};

export type BookingOutcome =
  | { kind: 'taken' }
  | { kind: 'held'; bookingId: string }
  | { kind: 'retry'; message: string }
  | { kind: 'refused'; message: string; isBlocked: boolean };

export type OutcomeOf<TKind extends BookingOutcome['kind']> = Extract<
  BookingOutcome,
  { kind: TKind }
>;

export type FailureResolution = BookingOutcome | { kind: 'signIn' };

export type BookingPanelState = {
  dates: SearchDates;
  isRangeInvalid: boolean;
  canBook: boolean;
  guests: number;
  capacity: number;
  services: ServicesState;
  selectedIds: readonly string[];
  quote: QuoteState;
  outcome: BookingOutcome | null;
  isBookDisabled: boolean;
  isSubmitting: boolean;
};

export type BookingPanelActions = {
  handleDatesChange: (dates: SearchDates) => void;
  handleGuestsChange: (guests: number) => void;
  handleServiceToggle: (serviceId: string) => void;
  handleServicesRetry: () => void;
  handleQuoteRetry: () => void;
  handleBookNow: () => void;
};

export type BookingPanelController = { state: BookingPanelState; actions: BookingPanelActions };
