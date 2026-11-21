import { BONUS_STALE_TIME_MS } from '@/shared/config';
import { bonusMineQueryOptions } from '@/shared/types';

export const myBonusQueryOptions = () => ({
  ...bonusMineQueryOptions(),
  staleTime: BONUS_STALE_TIME_MS,
});
