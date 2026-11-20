import type { ReactNode, RefObject } from 'react';

import type { SearchDates } from '@/features/search-dates';

import type { MoneyResponse, QuoteResponse, ServiceResponse } from '@/shared/types';

import type {
  BookingOutcome,
  BookingPanelController,
  QuoteState,
  ServiceGroup,
  ServicesState,
} from './booking-panel-view';

export type ChoiceParams = Pick<URLSearchParams, 'get'>;

export type BookingPanelProps = {
  roomId: string;
  nightlyPrice: MoneyResponse;
  capacity: number;
};

export type BookingPanelShellProps = { children: ReactNode };

export type NightlyPriceProps = { nightlyPriceMinor: number };

export type BookingPanelContentProps = BookingPanelProps;

export type BookingFormProps = { controller: BookingPanelController; nightlyPriceMinor: number };

export type BookingDatesProps = {
  dates: SearchDates;
  isRangeInvalid: boolean;
  ruleMessage: string | null;
  onDatesChange: (dates: SearchDates) => void;
  fieldRef: RefObject<HTMLButtonElement | null>;
};

export type BookingGuestsProps = {
  guests: number;
  capacity: number;
  onChange: (guests: number) => void;
};

export type BookingExtrasProps = {
  services: ServicesState;
  selectedIds: readonly string[];
  onToggle: (serviceId: string) => void;
  onRetry: () => void;
};

export type ExtrasGroupsProps = {
  groups: readonly ServiceGroup[];
  selectedIds: readonly string[];
  onToggle: (serviceId: string) => void;
};

export type ExtraOptionProps = {
  service: ServiceResponse;
  isSelected: boolean;
  onToggle: () => void;
};

export type PanelErrorProps = { message: string; onRetry: () => void };

export type PriceBreakdownProps = {
  state: QuoteState;
  canBook: boolean;
  onRetry: () => void;
};

export type QuoteLinesProps = { quote: QuoteResponse };

export type BookNowActionProps = {
  canBook: boolean;
  isDisabled: boolean;
  isSubmitting: boolean;
  onBook: () => void;
  onChooseDates: () => void;
};

export type BookingOutcomeMessageProps = {
  outcome: BookingOutcome | null;
  dates: SearchDates;
  onRetry: () => void;
};

export type OutcomeRenderContext = Pick<BookingOutcomeMessageProps, 'dates' | 'onRetry'>;

export type MobileBookingBarProps = {
  quote: QuoteResponse | null;
  nightlyPriceMinor: number;
  hasExtras: boolean;
};
