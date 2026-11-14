import type { RoomCategory } from '@/entities/room';
import type { CategoryCardState, CategoryStarts } from '../types/landing-page-types';

import { useQuery } from '@tanstack/react-query';

import { ROOM_CATEGORIES } from '@/entities/room';
import { roomsListQueryOptions } from '@/shared/types';

import { LANDING_STALE_TIME_MS } from '../config/landing-page-copy';
import { getCategoryStarts } from '../lib/get-category-starts';

type CardFlags = { isError: boolean; isPending: boolean };

const resolveCardState = (
  category: RoomCategory,
  starts: CategoryStarts,
  { isError, isPending }: CardFlags,
): CategoryCardState => {
  if (isError) return 'error';
  if (isPending) return 'loading';
  return starts[category] ? 'onSale' : 'comingSoon';
};

export const useCategoryCards = () => {
  const { data, isError, isPending } = useQuery({
    ...roomsListQueryOptions(),
    staleTime: LANDING_STALE_TIME_MS,
  });
  const starts = getCategoryStarts(data ?? []);

  return {
    state: {
      isLoading: isPending && !isError,
      cards: ROOM_CATEGORIES.map((category) => ({
        category,
        state: resolveCardState(category, starts, { isError, isPending }),
        start: starts[category],
      })),
    },
  };
};
