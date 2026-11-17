import type { BookingFormProps } from '../types/booking-panel-props';

import { useRef } from 'react';

import { Icon, Price } from '@/shared/ui';

import { BOOKING_PANEL_COPY } from '../config/booking-panel-copy';
import { BookNowAction } from './book-now-action';
import { BookingDates } from './booking-dates';
import { BookingExtras } from './booking-extras';
import { CancellationNote } from './cancellation-note';
import { PriceBreakdown } from './price-breakdown';

export const BookingForm = ({ controller, nightlyPriceMinor, signInHref }: BookingFormProps) => {
  const { state, actions } = controller;
  const stayFieldRef = useRef<HTMLButtonElement>(null);
  const handleChooseDates = (): void => stayFieldRef.current?.click();

  return (
    <>
      <p className="flex items-baseline gap-xs border-b border-neutral-100 pb-md font-price text-price-lg font-medium tabular-nums text-neutral-400">
        <Price amountMinor={nightlyPriceMinor} />
        <span className="font-body text-body-md font-normal text-neutral-300">
          {BOOKING_PANEL_COPY.perNight}
        </span>
      </p>
      <BookingDates
        dates={state.dates}
        isRangeInvalid={state.isRangeInvalid}
        onDatesChange={actions.handleDatesChange}
        fieldRef={stayFieldRef}
      />
      <BookingExtras
        groups={state.extraGroups}
        selectedIds={state.selectedIds}
        onToggle={actions.handleExtraToggle}
      />
      <PriceBreakdown quote={state.quote} />
      <div className="flex flex-col gap-sm">
        <BookNowAction
          canBook={state.canBook}
          isSignedIn={state.isSignedIn}
          signInHref={signInHref}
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
      </div>
    </>
  );
};
