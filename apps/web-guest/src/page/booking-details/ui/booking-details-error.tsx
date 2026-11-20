import type { BookingDetailsErrorProps } from '../types/booking-details-page-props';

import { Alert, Button } from '@/shared/ui';

import { BOOKING_DETAILS_PAGE_COPY as COPY } from '../config/booking-details-page-copy';

export const BookingDetailsError = ({ onRetry }: BookingDetailsErrorProps) => (
  <main className="flex-1 bg-surface-200 pb-section">
    <div className="mx-auto max-w-container px-margin-sm pt-lg lg:px-margin">
      <Alert variant="error" className="flex flex-col items-start gap-md p-lg">
        <p className="text-body-md">{COPY.error}</p>
        <Button onClick={onRetry}>{COPY.tryAgain}</Button>
      </Alert>
    </div>
  </main>
);
