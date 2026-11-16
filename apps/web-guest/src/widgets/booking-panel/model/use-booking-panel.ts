import type { ChangeEvent } from 'react';

import type {
  BookingConfirmation,
  BookingExtraId,
  BookingPanelController,
} from '../types/booking-panel-view';
import type { SearchDates } from '@/features/search-dates';

import { useState } from 'react';

import { isInvalidDateRange } from '@/features/search-dates';
import { buildStayQuote } from '@/entities/booking';
import { useSession } from '@/entities/user';
import { countNights } from '@/shared/lib';

import { getBookingExtras } from '../api/get-booking-extras';
import { buildExtraGroups } from '../lib/build-extra-groups';
import { isBookableRange } from '../lib/is-bookable-range';
import { selectChosenCharges } from '../lib/select-chosen-charges';
import { toggleExtraId } from '../lib/toggle-extra-id';

type UseBookingPanelOptions = { nightlyPriceMinor: number };

const INITIAL_DATES: SearchDates = { checkIn: '', checkOut: '' };
const DEFAULT_EXTRA_IDS: readonly BookingExtraId[] = ['breakfast'];
const SIGNED_IN_STATUS = 'signedIn';

export const useBookingPanel = ({
  nightlyPriceMinor,
}: UseBookingPanelOptions): BookingPanelController => {
  const { status } = useSession();
  const [dates, setDates] = useState<SearchDates>(INITIAL_DATES);
  const [selectedIds, setSelectedIds] = useState<readonly BookingExtraId[]>(DEFAULT_EXTRA_IDS);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);

  const extras = getBookingExtras();
  const chosenCharges = selectChosenCharges(extras, selectedIds);
  const canBook = isBookableRange(dates);
  const quote = canBook
    ? buildStayQuote({
        nights: countNights(dates.checkIn, dates.checkOut),
        nightlyPriceMinor,
        charges: chosenCharges,
      })
    : null;

  const handleCheckInChange = (event: ChangeEvent<HTMLInputElement>): void =>
    setDates((previous) => ({ ...previous, checkIn: event.target.value }));

  const handleCheckOutChange = (event: ChangeEvent<HTMLInputElement>): void =>
    setDates((previous) => ({ ...previous, checkOut: event.target.value }));

  const handleExtraToggle = (extraId: BookingExtraId): void =>
    setSelectedIds((previous) => toggleExtraId(previous, extraId));

  const handleBookNow = (): void => {
    if (!quote || status !== SIGNED_IN_STATUS) return;
    setConfirmation({
      dates,
      extraLabels: chosenCharges.map(({ label }) => label),
      quote,
    });
  };

  return {
    state: {
      dates,
      extraGroups: buildExtraGroups(extras),
      selectedIds,
      quote,
      canBook,
      isRangeInvalid: isInvalidDateRange(dates),
      isSignedIn: status === SIGNED_IN_STATUS,
      confirmation,
    },
    actions: {
      handleCheckInChange,
      handleCheckOutChange,
      handleExtraToggle,
      handleBookNow,
    },
  };
};
