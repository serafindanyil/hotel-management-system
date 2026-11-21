import type { BonusRuleState } from '../types/my-bonus-page-types';

import { usePublicSettings } from '@/entities/settings';

export const useBonusRule = (): BonusRuleState => {
  const { data, isPending } = usePublicSettings();

  return { bonusRateUah: data?.bonusRateUah, isPending };
};
