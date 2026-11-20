import type { SearchDates } from '@/features/search-dates';

import type { QuoteRequest } from '@/shared/types';

type BuildQuoteRequestOptions = {
  roomId: string;
  dates: SearchDates;
  guests: number;
  serviceIds: readonly string[];
};

export const buildQuoteRequest = ({
  roomId,
  dates,
  guests,
  serviceIds,
}: BuildQuoteRequestOptions): QuoteRequest => ({
  roomId,
  checkIn: dates.checkIn,
  checkOut: dates.checkOut,
  guests,
  serviceIds: [...serviceIds].sort(),
});
