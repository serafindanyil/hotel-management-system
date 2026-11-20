'use client';

import type { BookingPanelContentProps } from '../types/booking-panel-props';

import { useSearchParams } from 'next/navigation';

import { useBookingPanel } from '../model/use-booking-panel';
import { BookingForm } from './booking-form';
import { BookingPanelShell } from './booking-panel-shell';
import { MobileBookingBar } from './mobile-booking-bar';

export const BookingPanelContent = ({
  roomId,
  nightlyPrice,
  capacity,
}: BookingPanelContentProps) => {
  const nightlyPriceMinor = nightlyPrice.amountMinor;
  const controller = useBookingPanel({ roomId, capacity, choiceParams: useSearchParams() });
  const { state } = controller;

  return (
    <>
      <BookingPanelShell>
        <BookingForm controller={controller} nightlyPriceMinor={nightlyPriceMinor} />
      </BookingPanelShell>
      <MobileBookingBar
        quote={state.quote.quote}
        nightlyPriceMinor={nightlyPriceMinor}
        hasExtras={state.selectedIds.length > 0}
      />
    </>
  );
};
