import type { ChangeEventHandler } from 'react';

import type { SearchDates } from '@/features/search-dates';

import type { StayCharge, StayQuote } from '@/entities/booking';

export type BookingExtraId = 'breakfast' | 'dinner' | 'shuttle' | 'spa';

export type ExtraGroupKey = 'meals' | 'shuttle' | 'spa';

export type BookingExtraOption = StayCharge & { id: BookingExtraId; group: ExtraGroupKey };

export type BookingExtraGroup = {
  key: ExtraGroupKey;
  label: string;
  extras: readonly BookingExtraOption[];
};

export type BookingConfirmation = {
  dates: SearchDates;
  extraLabels: readonly string[];
  quote: StayQuote;
};

export type BookingPanelState = {
  dates: SearchDates;
  extraGroups: readonly BookingExtraGroup[];
  selectedIds: readonly BookingExtraId[];
  quote: StayQuote | null;
  canBook: boolean;
  isRangeInvalid: boolean;
  isSignedIn: boolean;
  confirmation: BookingConfirmation | null;
};

export type BookingPanelActions = {
  handleCheckInChange: ChangeEventHandler<HTMLInputElement>;
  handleCheckOutChange: ChangeEventHandler<HTMLInputElement>;
  handleExtraToggle: (extraId: BookingExtraId) => void;
  handleBookNow: () => void;
};

export type BookingPanelController = { state: BookingPanelState; actions: BookingPanelActions };
