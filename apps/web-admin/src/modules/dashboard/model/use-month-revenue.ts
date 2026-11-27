import type { QueryStatus } from '@/shared/types';
import type { MonthRevenue } from '../types/dashboard-types';

import { useQuery } from '@tanstack/react-query';

import { readQueryStatus, todayInHotelZone } from '@/shared/lib';
import { reportsRevenueQueryOptions } from '@/shared/types';

import { FIRST_MONTH, LAST_MONTH } from '../config/dashboard-rules';
import { findMonthRevenue } from '../lib/find-month-revenue';

export const useMonthRevenue = (): { status: QueryStatus; revenue: MonthRevenue | undefined } => {
  const [year, month] = todayInHotelZone().split('-').map(Number);
  const isJanuary = month === FIRST_MONTH;
  const thisYearQuery = useQuery(reportsRevenueQueryOptions({ year }));
  const lastYearQuery = useQuery({
    ...reportsRevenueQueryOptions({ year: year - 1 }),
    enabled: isJanuary,
  });
  const thisMonths = thisYearQuery.data;
  const lastMonths = isJanuary ? lastYearQuery.data : thisMonths;

  return {
    status: readQueryStatus(isJanuary ? [thisYearQuery, lastYearQuery] : [thisYearQuery]),
    revenue:
      thisMonths === undefined || lastMonths === undefined
        ? undefined
        : {
            thisMinor: findMonthRevenue(thisMonths, month),
            lastMinor: findMonthRevenue(lastMonths, isJanuary ? LAST_MONTH : month - 1),
          },
  };
};
