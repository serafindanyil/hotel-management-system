import type { QueryStatus } from '@/shared/types';
import type { TodayCounts } from '../types/dashboard-types';

import { useQuery } from '@tanstack/react-query';

import { FRONT_DESK_STALE_TIME_MS } from '@/shared/config';
import { readQueryStatus, todayInHotelZone } from '@/shared/lib';
import { frontDeskListQueryOptions } from '@/shared/types';

export const useTodayCounts = (): { status: QueryStatus; counts: TodayCounts | undefined } => {
  const query = useQuery({
    ...frontDeskListQueryOptions({ date: todayInHotelZone() }),
    staleTime: FRONT_DESK_STALE_TIME_MS,
    retry: false,
  });
  const lists = query.data;

  return {
    status: readQueryStatus([query]),
    counts:
      lists === undefined
        ? undefined
        : {
            pending: lists.pending.length,
            arrivals: lists.arrivals.length,
            inHouse: lists.inHouse.length,
            departures: lists.departures.length,
          },
  };
};
