import { useQuery } from '@tanstack/react-query';

import { settingsReadPublicQueryOptions } from '@/shared/types';

import { SETTINGS_STALE_TIME_MS } from '../config/room-details-page-copy';

export const useCancellationWindow = () => {
  const { data, isPending } = useQuery({
    ...settingsReadPublicQueryOptions(),
    staleTime: SETTINGS_STALE_TIME_MS,
  });

  return { state: { hours: data?.cancellationWindowHours, isPending } };
};
