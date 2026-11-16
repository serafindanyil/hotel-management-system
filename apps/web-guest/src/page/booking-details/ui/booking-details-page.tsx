'use client';

import type { BookingDetailsPageProps } from '../types/booking-details-page-props';

import { BookingPrice, BookingStatusBadge, BookingStay, useBooking } from '@/entities/booking';
import { ROUTES } from '@/shared/config';
import { Button, Icon, TextLink } from '@/shared/ui';

import { BOOKING_DETAILS_PAGE_COPY as COPY } from '../config/booking-details-page-copy';

import { ManageStayPanel } from './manage-stay-panel';

export const BookingDetailsPage = ({ bookingId }: BookingDetailsPageProps) => {
  const { state } = useBooking(bookingId);
  if (!state.booking) return null;
  const { booking } = state;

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
          {booking.status === 'CONFIRMED' && (
            <div className="lg:col-span-4 lg:col-start-9 lg:row-span-2 lg:row-start-1">
              <ManageStayPanel freeCancellationUntil={booking.freeCancellationUntil} />
            </div>
          )}
          <div className="lg:col-span-8 lg:col-start-1">
            <BookingPrice booking={booking} />
          </div>
        </div>
      </div>
    </main>
  );
};
