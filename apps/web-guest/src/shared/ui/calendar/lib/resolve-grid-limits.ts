import type { MonthLimits } from '../types/calendar';

import { viewedMonthToDate } from './calendar-date';
import { shiftViewedMonth } from './viewed-month';

// The library shows outside days only inside its start and end months, so the navigable range is one month wider and `disabled` enforces the real limit.
export const resolveGridLimits = ({ first, last }: MonthLimits) => ({
  firstNavigableMonth: viewedMonthToDate(shiftViewedMonth(first, -1)),
  lastNavigableMonth: viewedMonthToDate(shiftViewedMonth(last, 1)),
  firstOfferedDay: viewedMonthToDate(first),
  dayAfterLastOffered: viewedMonthToDate(shiftViewedMonth(last, 1)),
});
