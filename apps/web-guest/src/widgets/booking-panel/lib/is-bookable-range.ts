import type { SearchDates } from '@/features/search-dates';

import { isInvalidDateRange } from '@/features/search-dates';

export const isBookableRange = (dates: SearchDates): boolean =>
  dates.checkIn !== '' && dates.checkOut !== '' && !isInvalidDateRange(dates);
