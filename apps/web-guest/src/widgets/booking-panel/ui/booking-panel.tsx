'use client';

import type { BookingPanelProps } from '../types/booking-panel-props';

import { buildPathWithReturn } from '@/features/auth';
import { ROUTES } from '@/shared/config';

import { BOOKING_PANEL_COPY, BOOKING_PANEL_ID } from '../config/booking-panel-copy';
import { useBookingPanel } from '../model/use-booking-panel';
import { BookingConfirmed } from './booking-confirmed';
import { BookingForm } from './booking-form';
import { MobileBookingBar } from './mobile-booking-bar';

export const BookingPanel = ({ roomId, title, nightlyPrice }: BookingPanelProps) => {
  const nightlyPriceMinor = nightlyPrice.amountMinor;
  const controller = useBookingPanel({ nightlyPriceMinor });
  const { state } = controller;
  const signInHref = buildPathWithReturn(ROUTES.signIn, ROUTES.roomDetails(roomId));

  return (
    <>
      <section
        id={BOOKING_PANEL_ID}
        aria-label={BOOKING_PANEL_COPY.panelLabel}
        className="flex flex-col gap-lg border border-neutral-100 bg-surface-100 p-lg"
      >
        {state.confirmation ? (
          <BookingConfirmed title={title} confirmation={state.confirmation} />
        ) : (
          <BookingForm
            controller={controller}
            nightlyPriceMinor={nightlyPriceMinor}
            signInHref={signInHref}
          />
        )}
      </section>
      <MobileBookingBar
        quote={state.quote}
        nightlyPriceMinor={nightlyPriceMinor}
        hasExtras={state.selectedIds.length > 0}
      />
    </>
  );
};
