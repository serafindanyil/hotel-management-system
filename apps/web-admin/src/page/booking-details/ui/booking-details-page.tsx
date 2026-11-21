import type { BookingDetailsPageProps } from '../types/booking-details-page-props';

import Link from 'next/link';

import { BookingDetails } from '@/modules/bookings';
import { ROUTES } from '@/shared/config';

import { BOOKING_DETAILS_PAGE_COPY } from '../config/booking-details-page-copy';

export const BookingDetailsPage = ({ bookingId }: BookingDetailsPageProps) => (
  <>
    <div className="grid gap-2">
      <Link href={ROUTES.frontDesk} className="text-sm text-muted-foreground hover:text-foreground">
        {BOOKING_DETAILS_PAGE_COPY.backToFrontDesk}
      </Link>
      <h1 className="text-2xl font-semibold">{BOOKING_DETAILS_PAGE_COPY.title}</h1>
    </div>
    <BookingDetails bookingId={bookingId} />
  </>
);
