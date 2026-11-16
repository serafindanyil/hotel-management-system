import type { FormEvent } from 'react';
import type { DateSearchOptions, SearchDates } from '../types/search-dates';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { buildSearchRoomsHref } from '../lib/build-search-rooms-href';
import { isInvalidDateRange } from '../lib/is-invalid-date-range';

const EMPTY_SEARCH_DATES: SearchDates = { checkIn: '', checkOut: '' };

export const useDateSearch = ({
  initialDates = EMPTY_SEARCH_DATES,
  currentQuery = '',
}: DateSearchOptions = {}) => {
  const router = useRouter();
  const [dates, setDates] = useState<SearchDates>(initialDates);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const isRangeError = hasSubmitted && isInvalidDateRange(dates);

  const handleDatesChange = (nextDates: SearchDates): void => setDates(nextDates);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setHasSubmitted(true);
    if (isInvalidDateRange(dates)) return;
    router.push(buildSearchRoomsHref(dates, currentQuery));
  };

  return {
    state: { dates, isRangeError },
    actions: { handleDatesChange, handleSubmit },
  };
};
