import type { ServicesState } from '../types/booking-panel-view';

import { useQuery } from '@tanstack/react-query';

import { SETTINGS_STALE_TIME_MS } from '@/shared/config';
import { servicesListQueryOptions } from '@/shared/types';

import { buildServiceGroups } from '../lib/build-service-groups';

export const useBookingServices = () => {
  const { data, isPending, isError, refetch } = useQuery({
    ...servicesListQueryOptions(),
    staleTime: SETTINGS_STALE_TIME_MS,
  });
  const state: ServicesState = {
    groups: buildServiceGroups(data ?? []),
    isPending,
    isError,
  };

  return { state, services: data, actions: { retry: () => void refetch() } };
};
