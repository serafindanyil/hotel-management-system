import type { BonusState } from '../types/bonus-view';

import { useQuery } from '@tanstack/react-query';

import { myBonusQueryOptions } from '../api/bonus-query-options';
import { toBonusEntry } from '../lib/to-bonus-entry';

export const useBonus = () => {
  const { data, isPending, isError, refetch } = useQuery(myBonusQueryOptions());
  const state: BonusState = {
    balancePoints: data?.balance ?? 0,
    history: data?.entries.map(toBonusEntry) ?? [],
    isPending,
    isError,
  };

  return { state, actions: { retry: () => void refetch() } };
};
