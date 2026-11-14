import { useQuery } from '@tanstack/react-query';

import { useSession } from '@/entities/user';
import { settingsReadPublicQueryOptions } from '@/shared/types';

import { LANDING_STALE_TIME_MS } from '../config/landing-page-copy';

export const useBonusBanner = () => {
  const { status } = useSession();
  const { data, isError } = useQuery({
    ...settingsReadPublicQueryOptions(),
    staleTime: LANDING_STALE_TIME_MS,
  });

  return {
    state: {
      bonusRateUah: data?.bonusRateUah,
      isRateFailed: isError,
      sessionStatus: status,
    },
  };
};
