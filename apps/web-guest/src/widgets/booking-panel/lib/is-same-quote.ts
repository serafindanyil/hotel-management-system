import type { QuoteResponse } from '@/shared/types';

import { buildBookingRequest } from './build-booking-request';

export const isSameQuote = (first: QuoteResponse, second: QuoteResponse): boolean =>
  JSON.stringify(buildBookingRequest(first)) === JSON.stringify(buildBookingRequest(second));
