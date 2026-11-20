import type { BookingResponse, CreateBookingRequest, QuoteResponse } from '@/shared/types';

import type { FailureResolution } from '../types/booking-panel-view';
import type { BookingFailureKind } from './classify-booking-error';

import { NetworkError } from '@/shared/api';
import { bookingsListMine } from '@/shared/types';

import { BOOKING_PANEL_COPY } from '../config/booking-panel-copy';
import { classifyBookingError } from './classify-booking-error';
import { findHeldBooking } from './find-held-booking';
import { isSameQuote } from './is-same-quote';

export type FailureContext = {
  error: unknown;
  quote: QuoteResponse;
  request: CreateBookingRequest;
  refetchQuote: () => Promise<QuoteResponse | undefined>;
};

const SIGN_IN_RESOLUTION: FailureResolution = { kind: 'signIn' };

const readMessage = (error: unknown): string =>
  error instanceof Error ? error.message : BOOKING_PANEL_COPY.genericError;

const fetchOwnBookings = async (): Promise<BookingResponse[] | null> => {
  try {
    return await bookingsListMine();
  } catch {
    return null;
  }
};

const resolveUnavailable = async ({
  error,
  request,
}: FailureContext): Promise<FailureResolution> => {
  const bookings = await fetchOwnBookings();
  if (!bookings) return { kind: 'retry', message: BOOKING_PANEL_COPY.genericError };
  const held = findHeldBooking(bookings, request);
  if (held) return { kind: 'held', bookingId: held.id };
  if (error instanceof NetworkError) return { kind: 'retry', message: error.message };
  return { kind: 'taken' };
};

const resolveRuleViolated = async ({
  error,
  quote,
  refetchQuote,
}: FailureContext): Promise<FailureResolution> => {
  const refreshed = await refetchQuote();
  const hasNewPrices = refreshed !== undefined && !isSameQuote(quote, refreshed);
  return { kind: 'refused', message: readMessage(error), isBlocked: !hasNewPrices };
};

const resolveUnauthorized = async (): Promise<FailureResolution> => SIGN_IN_RESOLUTION;

const resolveOther = async ({ error }: FailureContext): Promise<FailureResolution> => ({
  kind: 'retry',
  message: readMessage(error),
});

const FAILURE_RESOLVERS = {
  unavailable: resolveUnavailable,
  ruleViolated: resolveRuleViolated,
  unauthorized: resolveUnauthorized,
  other: resolveOther,
} as const satisfies Record<
  BookingFailureKind,
  (context: FailureContext) => Promise<FailureResolution>
>;

export const resolveFailureOutcome = (context: FailureContext): Promise<FailureResolution> =>
  FAILURE_RESOLVERS[classifyBookingError(context.error)](context);
