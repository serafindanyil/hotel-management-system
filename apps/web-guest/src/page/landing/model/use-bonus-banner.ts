import { useQuery } from '@tanstack/react-query';

import { useSession } from '@/entities/user';
import { SETTINGS_STALE_TIME_MS } from '@/shared/config';
import { settingsReadPublicQueryOptions } from '@/shared/types';


export const useBonusBanner = () => {
  const { status } = useSession();
  const { data, isError } = useQuery({
    ...settingsReadPublicQueryOptions(),
    staleTime: SETTINGS_STALE_TIME_MS,
  });

  return {
    state: {
      bonusRateUah: data?.bonusRateUah,
      isRateFailed: isError,
      sessionStatus: status,
    },
  };
};
