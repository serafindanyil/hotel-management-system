import type { ExtendBookingTarget } from '../types/extend-booking';

import { useQuery } from '@tanstack/react-query';

import { extensionQuoteQueryOptions } from '../api/extension-quote-query-options';
import { buildExtendSummary } from '../lib/build-extend-summary';

type UseExtensionQuoteOptions = {
  booking: ExtendBookingTarget;
  pickedDate: string;
  isEnabled: boolean;
};

export const useExtensionQuote = ({ booking, pickedDate, isEnabled }: UseExtensionQuoteOptions) => {
  const { data, error, isPending, isError, refetch } = useQuery({
    ...extensionQuoteQueryOptions({ bookingId: booking.id, newCheckOut: pickedDate }),
    enabled: isEnabled && pickedDate !== '',
  });

  return {
    summary: data ? buildExtendSummary(booking, data) : null,
    error,
    isQuoting: pickedDate !== '' && isPending,
    isError,
    retry: () => void refetch(),
  };
};
