import type { BookNowActionProps } from '../types/booking-panel-props';

import { Button } from '@/shared/ui';

import { BOOKING_PANEL_COPY } from '../config/booking-panel-copy';

export const BookNowAction = ({
  canBook,
  isDisabled,
  isSubmitting,
  onBook,
  onChooseDates,
}: BookNowActionProps) => (
  <Button
    isFullWidth
    disabled={canBook && isDisabled}
    isLoading={isSubmitting}
    onClick={canBook ? onBook : onChooseDates}
  >
    {BOOKING_PANEL_COPY.bookNow}
  </Button>
);
