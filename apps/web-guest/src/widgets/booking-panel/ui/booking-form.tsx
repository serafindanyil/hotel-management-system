import type { BookingFormProps } from '../types/booking-panel-props';

import { Icon, Price } from '@/shared/ui';

import { BOOKING_PANEL_COPY } from '../config/booking-panel-copy';
import { BookNowAction } from './book-now-action';
import { BookingDates } from './booking-dates';
import { BookingExtras } from './booking-extras';
import { CancellationNote } from './cancellation-note';
import { PriceBreakdown } from './price-breakdown';

export const BookingForm = ({ controller, nightlyPriceMinor, signInHref }: BookingFormProps) => {
  const { state, actions } = controller;

  return (
    <>
      <Price
        amountMinor={nightlyPriceMinor}
        isPerNight
        className="block border-b border-neutral-100 pb-md text-price-lg font-medium tabular-nums text-neutral-400"
      />
      <BookingDates
        dates={state.dates}
        isRangeInvalid={state.isRangeInvalid}
        onCheckInChange={actions.handleCheckInChange}
        onCheckOutChange={actions.handleCheckOutChange}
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
        />
        <div className="flex items-start gap-xs text-body-sm text-neutral-300">
          <Icon name="info" className="mt-0.5 size-4 shrink-0" />
          <div className="flex min-w-0 flex-col gap-xs">
            <p>{BOOKING_PANEL_COPY.noPayment}</p>
            <CancellationNote />
          </div>
        </div>
      </div>
    </>
  );
};
