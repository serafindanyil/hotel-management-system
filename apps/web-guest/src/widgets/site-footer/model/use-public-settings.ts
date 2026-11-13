import { useQuery } from '@tanstack/react-query';

import { settingsReadPublicQueryOptions } from '@/shared/types';

const SETTINGS_STALE_TIME_MS = 60_000;

export const usePublicSettings = () => {
  const { data, isError } = useQuery({
    ...settingsReadPublicQueryOptions(),
    staleTime: SETTINGS_STALE_TIME_MS,
  });

  return { state: { settings: data, isError } };
};
