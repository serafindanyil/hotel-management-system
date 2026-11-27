import type { QueryStatus, RatePoint } from '@/shared/types';

import type { TrendPeriod } from '../types/dashboard-types';

import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useState } from 'react';

import { readQueryStatus, toRatePoints, todayInHotelZone } from '@/shared/lib';
import { reportsOccupancyQueryOptions } from '@/shared/types';

import { DEFAULT_TREND_DAYS } from '../config/dashboard-rules';
import { buildTrendRange } from '../lib/build-trend-range';

export const useOccupancyTrend = (): {
  state: {
    days: TrendPeriod;
    status: QueryStatus;
    isRefreshing: boolean;
    points: RatePoint[] | undefined;
  };
  actions: { changeDays: (days: TrendPeriod) => void };
} => {
  const [days, setDays] = useState<TrendPeriod>(DEFAULT_TREND_DAYS);
  const query = useQuery({
    ...reportsOccupancyQueryOptions(buildTrendRange(todayInHotelZone(), days)),
    placeholderData: keepPreviousData,
  });

  return {
    state: {
      days,
      status: readQueryStatus([query]),
      isRefreshing: query.isPlaceholderData,
      points: query.data && toRatePoints(query.data.byDay),
    },
    actions: { changeDays: setDays },
  };
};
