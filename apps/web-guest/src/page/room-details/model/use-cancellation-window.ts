import { useQuery } from '@tanstack/react-query';

import { SETTINGS_STALE_TIME_MS } from '@/shared/config';
import { settingsReadPublicQueryOptions } from '@/shared/types';


export const useCancellationWindow = () => {
  const { data, isPending } = useQuery({
    ...settingsReadPublicQueryOptions(),
    staleTime: SETTINGS_STALE_TIME_MS,
  });

  return { state: { hours: data?.cancellationWindowHours, isPending } };
};
