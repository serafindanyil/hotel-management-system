import type { QueryStatus } from '@/shared/types';
import type { MonthRates } from '../types/dashboard-types';

import { useQuery } from '@tanstack/react-query';

import { readQueryStatus, todayInHotelZone } from '@/shared/lib';
import { reportsOccupancyQueryOptions } from '@/shared/types';

import { buildMonthRanges } from '../lib/build-month-ranges';

export const useMonthOccupancy = (): { status: QueryStatus; rates: MonthRates | undefined } => {
  const { current, previous } = buildMonthRanges(todayInHotelZone());
  const currentQuery = useQuery(reportsOccupancyQueryOptions(current));
  const previousQuery = useQuery(reportsOccupancyQueryOptions(previous));
  const thisReport = currentQuery.data;
  const lastReport = previousQuery.data;

  return {
    status: readQueryStatus([currentQuery, previousQuery]),
    rates:
      thisReport === undefined || lastReport === undefined
        ? undefined
        : { thisRate: thisReport.overall.rate, lastRate: lastReport.overall.rate },
  };
};
