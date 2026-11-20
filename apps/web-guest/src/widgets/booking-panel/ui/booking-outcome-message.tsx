import type { ReactNode } from 'react';

import type {
  BookingOutcomeMessageProps,
  OutcomeRenderContext,
} from '../types/booking-panel-props';
import type { BookingOutcome, OutcomeOf } from '../types/booking-panel-view';

import { buildSearchRoomsHref } from '@/features/search-dates';
import { ROUTES } from '@/shared/config';
import { Alert, Button, LinkButton } from '@/shared/ui';

import { BOOKING_PANEL_COPY as COPY } from '../config/booking-panel-copy';

const renderRefused = ({ message }: OutcomeOf<'refused'>): ReactNode => (
  <Alert variant="error">{message}</Alert>
);

const renderRetry = (
  { message }: OutcomeOf<'retry'>,
  { onRetry }: OutcomeRenderContext,
): ReactNode => (
  <>
    <Alert variant="error">{message}</Alert>
    <Button variant="outline" onClick={onRetry}>
      {COPY.tryAgain}
    </Button>
  </>
);

const renderHeld = ({ bookingId }: OutcomeOf<'held'>): ReactNode => (
  <>
    <Alert variant="info">{COPY.heldRoom}</Alert>
    <LinkButton href={ROUTES.accountBookingDetails(bookingId)} variant="outline">
      {COPY.viewHeldBooking}
    </LinkButton>
  </>
);

const renderTaken = (_outcome: OutcomeOf<'taken'>, { dates }: OutcomeRenderContext): ReactNode => (
  <>
    <Alert variant="error">{COPY.takenRoom}</Alert>
    <LinkButton href={buildSearchRoomsHref(dates)} variant="outline">
      {COPY.seeFreeRooms}
    </LinkButton>
  </>
);

const renderOutcome = (outcome: BookingOutcome, context: OutcomeRenderContext): ReactNode => {
  if (outcome.kind === 'refused') return renderRefused(outcome);
  if (outcome.kind === 'retry') return renderRetry(outcome, context);
  if (outcome.kind === 'held') return renderHeld(outcome);
  return renderTaken(outcome, context);
};

export const BookingOutcomeMessage = ({ outcome, dates, onRetry }: BookingOutcomeMessageProps) => {
  if (!outcome) return null;
  return <div className="flex flex-col gap-sm">{renderOutcome(outcome, { dates, onRetry })}</div>;
};
