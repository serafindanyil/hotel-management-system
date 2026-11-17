import type { FormEvent } from 'react';
import type { DateSearchOptions } from '../types/search-dates';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { buildSearchRoomsHref } from '../lib/build-search-rooms-href';
import { isInvalidDateRange } from '../lib/is-invalid-date-range';
import { useStayDates } from './use-stay-dates';

export const useDateSearch = ({ initialDates, currentQuery = '' }: DateSearchOptions = {}) => {
  const router = useRouter();
  const { dates, setDates } = useStayDates(initialDates);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const isRangeError = hasSubmitted && isInvalidDateRange(dates);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setHasSubmitted(true);
    if (isInvalidDateRange(dates)) return;
    router.push(buildSearchRoomsHref(dates, currentQuery));
  };

  return {
    state: { dates, isRangeError },
    actions: { handleDatesChange: setDates, handleSubmit },
  };
};
