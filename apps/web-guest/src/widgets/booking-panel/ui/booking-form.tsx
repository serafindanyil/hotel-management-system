import type { BookingFormProps } from '../types/booking-panel-props';

import { useRef } from 'react';

import { Icon } from '@/shared/ui';

import { BOOKING_PANEL_COPY } from '../config/booking-panel-copy';
import { BookNowAction } from './book-now-action';
import { BookingDates } from './booking-dates';
import { BookingExtras } from './booking-extras';
import { BookingGuests } from './booking-guests';
import { BookingOutcomeMessage } from './booking-outcome-message';
import { CancellationNote } from './cancellation-note';
import { NightlyPrice } from './nightly-price';
import { PriceBreakdown } from './price-breakdown';

export const BookingForm = ({ controller, nightlyPriceMinor }: BookingFormProps) => {
  const { state, actions } = controller;
  const stayFieldRef = useRef<HTMLButtonElement>(null);
  const handleChooseDates = (): void => stayFieldRef.current?.click();

  return (
    <>
      <NightlyPrice nightlyPriceMinor={nightlyPriceMinor} />
      <BookingDates
        dates={state.dates}
        isRangeInvalid={state.isRangeInvalid}
        ruleMessage={state.quote.ruleMessage}
        onDatesChange={actions.handleDatesChange}
        fieldRef={stayFieldRef}
      />
      <BookingGuests
        guests={state.guests}
        capacity={state.capacity}
        onChange={actions.handleGuestsChange}
      />
      <BookingExtras
        services={state.services}
        selectedIds={state.selectedIds}
        onToggle={actions.handleServiceToggle}
        onRetry={actions.handleServicesRetry}
      />
      <PriceBreakdown
        state={state.quote}
        canBook={state.canBook}
        onRetry={actions.handleQuoteRetry}
      />
      <div className="flex flex-col gap-sm">
        <BookNowAction
          canBook={state.canBook}
          isDisabled={state.isBookDisabled}
          isSubmitting={state.isSubmitting}
          onBook={actions.handleBookNow}
          onChooseDates={handleChooseDates}
        />
        <div className="flex items-start gap-xs text-body-xs text-neutral-300">
          <Icon name="info" className="mt-0.5 size-icon-sm shrink-0" />
          <div className="flex min-w-0 flex-col gap-0.5">
            <p>{BOOKING_PANEL_COPY.noPayment}</p>
            <CancellationNote />
          </div>
        </div>
        <BookingOutcomeMessage
          outcome={state.outcome}
          dates={state.dates}
          onRetry={actions.handleBookNow}
        />
      </div>
    </>
  );
};
