import type { BookingOutcome, BookingPanelController } from '../types/booking-panel-view';
import type { ChoiceParams } from '../types/booking-panel-props';

import { isInvalidDateRange, useStayDates } from '@/features/search-dates';

import { buildChoiceKey } from '../lib/build-choice-key';
import { buildQuoteRequest } from '../lib/build-quote-request';
import { buildSignInHref } from '../lib/build-sign-in-href';
import { isBookableRange } from '../lib/is-bookable-range';
import { selectOfferedIds } from '../lib/select-offered-ids';
import { useBookingChoices } from './use-booking-choices';
import { useBookingServices } from './use-booking-services';
import { useBookingSubmit } from './use-booking-submit';
import { useStayQuote } from './use-stay-quote';

type UseBookingPanelOptions = { roomId: string; capacity: number; choiceParams: ChoiceParams };

const isBlockedOutcome = (outcome: BookingOutcome | null): boolean =>
  outcome?.kind === 'refused' && outcome.isBlocked;

export const useBookingPanel = ({
  roomId,
  capacity,
  choiceParams,
}: UseBookingPanelOptions): BookingPanelController => {
  const { dates, setDates } = useStayDates();
  const choices = useBookingChoices({ capacity, choiceParams });
  const services = useBookingServices();
  const { guests } = choices.state;
  const selectedIds = selectOfferedIds(choices.state.selectedIds, services.services);
  const canBook = isBookableRange(dates);
  const request = buildQuoteRequest({ roomId, dates, guests, serviceIds: selectedIds });
  const quote = useStayQuote({ request, isEnabled: canBook && !services.state.isPending });
  const submit = useBookingSubmit({
    quote: quote.state.quote,
    choiceKey: buildChoiceKey(request),
    signInHref: buildSignInHref({ roomId, guests, serviceIds: selectedIds }),
    refetchQuote: quote.actions.refetchQuote,
  });
  const { outcome, isSubmitting, isSessionPending } = submit.state;

  return {
    state: {
      dates,
      isRangeInvalid: isInvalidDateRange(dates),
      canBook,
      guests,
      capacity,
      services: services.state,
      selectedIds,
      quote: {
        ...quote.state,
        isLoading: quote.state.isLoading || (canBook && services.state.isPending),
      },
      outcome,
      isBookDisabled:
        quote.state.quote === null ||
        quote.state.isUpdating ||
        isSubmitting ||
        isSessionPending ||
        isBlockedOutcome(outcome),
      isSubmitting,
    },
    actions: {
      handleDatesChange: setDates,
      handleGuestsChange: choices.actions.handleGuestsChange,
      handleServiceToggle: choices.actions.handleServiceToggle,
      handleServicesRetry: services.actions.retry,
      handleQuoteRetry: quote.actions.retry,
      handleBookNow: submit.actions.handleBookNow,
    },
  };
};
