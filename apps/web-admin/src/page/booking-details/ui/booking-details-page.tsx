import Link from 'next/link';

import type { BookingDetailsPageProps } from '../types/booking-details-page-props';

import { ArrowLeftIcon } from 'lucide-react';

import { BookingDetails } from '@/modules/bookings';
import { ROUTES } from '@/shared/config';
import { Button, PageHeader } from '@/shared/ui';

import { BOOKING_DETAILS_PAGE_COPY } from '../config/booking-details-page-copy';

export const BookingDetailsPage = ({ bookingId }: BookingDetailsPageProps) => (
  <>
    <PageHeader
      title={BOOKING_DETAILS_PAGE_COPY.title}
      description={BOOKING_DETAILS_PAGE_COPY.description}
      actions={
        <Button asChild variant="outline">
          <Link href={ROUTES.frontDesk}>
            <ArrowLeftIcon />
            {BOOKING_DETAILS_PAGE_COPY.backToFrontDesk}
          </Link>
        </Button>
      }
    />
    <BookingDetails bookingId={bookingId} />
  </>
);
