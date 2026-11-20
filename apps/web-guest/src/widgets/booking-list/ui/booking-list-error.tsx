import type { BookingListErrorProps } from '../types/booking-list-props';

import { Alert, Button } from '@/shared/ui';

import { BOOKING_LIST_COPY } from '../config/booking-list-copy';

export const BookingListError = ({ onRetry }: BookingListErrorProps) => (
  <Alert variant="error" className="flex flex-col items-start gap-md p-lg">
    <p className="text-body-md">{BOOKING_LIST_COPY.error}</p>
    <Button onClick={onRetry}>{BOOKING_LIST_COPY.tryAgain}</Button>
  </Alert>
);
