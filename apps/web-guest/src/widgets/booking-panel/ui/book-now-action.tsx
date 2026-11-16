import type { BookNowActionProps } from '../types/booking-panel-props';

import { Button, LinkButton } from '@/shared/ui';

import { BOOKING_PANEL_COPY } from '../config/booking-panel-copy';

export const BookNowAction = ({ canBook, isSignedIn, signInHref, onBook }: BookNowActionProps) => {
  if (!canBook) {
    return (
      <Button isFullWidth disabled>
        {BOOKING_PANEL_COPY.bookNow}
      </Button>
    );
  }
  if (!isSignedIn) {
    return (
      <LinkButton href={signInHref} isFullWidth>
        {BOOKING_PANEL_COPY.bookNow}
      </LinkButton>
    );
  }
  return (
    <Button isFullWidth onClick={onBook}>
      {BOOKING_PANEL_COPY.bookNow}
    </Button>
  );
};
