import { usePublicSettings } from '@/entities/settings';
import { useSession } from '@/entities/user';

export const useBonusBanner = () => {
  const { status } = useSession();
  const { data, isError } = usePublicSettings();

  return {
    state: {
      bonusRateUah: data?.bonusRateUah,
      isRateFailed: isError,
      sessionStatus: status,
    },
  };
};
