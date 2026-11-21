import type { ExtensionQuoteInput } from '../types/extend-booking';

import { queryKeys } from '@/shared/api';
import { bookingsExtensionQuote } from '@/shared/types';

import {
  EXTENSION_QUOTE_OPERATION,
  EXTENSION_QUOTE_STALE_TIME_MS,
} from '../config/extend-booking-config';

export const extensionQuoteQueryOptions = ({ bookingId, newCheckOut }: ExtensionQuoteInput) => ({
  queryKey: queryKeys.endpoint(EXTENSION_QUOTE_OPERATION, { bookingId, body: { newCheckOut } }),
  queryFn: ({ signal }: { signal: AbortSignal }) =>
    bookingsExtensionQuote({ bookingId, body: { newCheckOut } }, { signal }),
  staleTime: EXTENSION_QUOTE_STALE_TIME_MS,
});
