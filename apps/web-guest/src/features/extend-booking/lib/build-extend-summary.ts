import type { QuoteResponse } from '@/shared/types';
import type { ExtendBookingTarget, ExtendSummary } from '../types/extend-booking';

export const buildExtendSummary = (
  { nights, totalMinor }: Pick<ExtendBookingTarget, 'nights' | 'totalMinor'>,
  quote: QuoteResponse,
): ExtendSummary => ({
  addedNights: quote.nights - nights,
  newTotalMinor: quote.total.amountMinor,
  differenceMinor: quote.total.amountMinor - totalMinor,
});
