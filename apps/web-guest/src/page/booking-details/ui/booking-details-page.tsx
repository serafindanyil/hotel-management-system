'use client';

import type { BookingDetailsPageProps } from '../types/booking-details-page-props';

import { ExtendStayButton } from '@/features/extend-booking';
import { BookingHistory, BookingPrice, BookingStatusBadge, BookingStay, useBooking } from '@/entities/booking';
import { ROUTES } from '@/shared/config';
import { Button, Icon, TextLink } from '@/shared/ui';

import { BOOKING_DETAILS_PAGE_COPY as COPY } from '../config/booking-details-page-copy';
import { buildBookingSignInHref } from '../lib/build-booking-sign-in-href';
import { resolveBookingActions } from '../lib/resolve-booking-actions';

import { BookingDetailsError } from './booking-details-error';
import { BookingDetailsSkeleton } from './booking-details-skeleton';
import { ManageStayPanel } from './manage-stay-panel';

export const BookingDetailsPage = ({ bookingId, notFoundView }: BookingDetailsPageProps) => {
  const { state, actions } = useBooking(bookingId);
  if (state.isNotFound) return notFoundView;
  if (state.isPending) return <BookingDetailsSkeleton />;
  if (!state.booking) return <BookingDetailsError onRetry={actions.retry} />;
  const { booking } = state;
  const allowed = resolveBookingActions(booking);

  return (
    <main className="flex-1 bg-surface-200 pb-section">
      <div className="mx-auto flex max-w-container flex-col gap-xl px-margin-sm pt-lg lg:px-margin">
        <section className="flex flex-col gap-sm">
          <TextLink
            href={ROUTES.accountBookings}
            className="inline-flex min-h-touch-target items-center gap-xs text-title-md font-medium"
          >
            <Icon name="arrowBack" className="size-5" />
            {COPY.backLink}
          </TextLink>
          <div className="flex flex-wrap items-center gap-md">
            <h1 className="text-headline-md font-medium text-neutral-400 lg:text-headline-lg lg:font-medium">
              {`${COPY.headingPrefix} ${booking.roomTitle}`}
            </h1>
            <BookingStatusBadge status={booking.status} />
          </div>
          <div className="flex flex-wrap items-center gap-sm">
            <p className="text-body-md text-neutral-300 tabular-nums">
              {`${COPY.referenceLabel} ${booking.reference}`}
            </p>
            <Button type="button" variant="secondary" className="h-auto min-h-touch-target gap-1 px-2.5 text-label-sm">
              <Icon name="copy" className="size-4" />
              {COPY.copyReference}
            </Button>
          </div>
        </section>
        <div className="grid grid-cols-1 items-start gap-xl lg:grid-cols-12">
          <div className="lg:col-span-8 lg:col-start-1">
            <BookingStay booking={booking} />
          </div>
          {allowed.hasAny && (
            <div className="lg:col-span-4 lg:col-start-9 lg:row-span-2 lg:row-start-1">
              <ManageStayPanel
                booking={booking}
                canCancel={allowed.canCancel}
                extendAction={
                  allowed.canExtend && (
                    <ExtendStayButton
                      booking={booking}
                      signInHref={buildBookingSignInHref(booking.id)}
                    />
                  )
                }
              />
            </div>
          )}
          <div className="lg:col-span-8 lg:col-start-1">
            <BookingPrice booking={booking} />
          </div>
          <div className="lg:col-span-8 lg:col-start-1">
            <BookingHistory entries={booking.history} />
          </div>
        </div>
      </div>
    </main>
  );
};
