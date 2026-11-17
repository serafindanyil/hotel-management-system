import type { RefObject } from 'react';

import type { SearchDates } from '@/features/search-dates';

import type { StayQuote } from '@/entities/booking';
import type { MoneyResponse } from '@/shared/types';

import type {
  BookingConfirmation,
  BookingExtraGroup,
  BookingExtraId,
  BookingExtraOption,
  BookingPanelController,
} from './booking-panel-view';

export type BookingPanelProps = { roomId: string; title: string; nightlyPrice: MoneyResponse };

export type BookingFormProps = {
  controller: BookingPanelController;
  nightlyPriceMinor: number;
  signInHref: string;
};

export type BookingDatesProps = {
  dates: SearchDates;
  isRangeInvalid: boolean;
  onDatesChange: (dates: SearchDates) => void;
  fieldRef: RefObject<HTMLButtonElement | null>;
};

export type BookingExtrasProps = {
  groups: readonly BookingExtraGroup[];
  selectedIds: readonly BookingExtraId[];
  onToggle: (extraId: BookingExtraId) => void;
};

export type ExtraOptionProps = {
  extra: BookingExtraOption;
  isSelected: boolean;
  onToggle: () => void;
};

export type PriceBreakdownProps = { quote: StayQuote | null };

export type BookNowActionProps = {
  canBook: boolean;
  isSignedIn: boolean;
  signInHref: string;
  onBook: () => void;
  onChooseDates: () => void;
};

export type BookingConfirmedProps = { title: string; confirmation: BookingConfirmation };

export type MobileBookingBarProps = {
  quote: StayQuote | null;
  nightlyPriceMinor: number;
  hasExtras: boolean;
};
