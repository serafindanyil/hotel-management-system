import type { DehydratedState } from '@tanstack/react-query';

import type { PageSearchParams } from '@/features/filter-rooms';

import { dehydrate } from '@tanstack/react-query';

import { toSearchParams } from '@/features/filter-rooms';
import { resolveStaySearch } from '@/features/search-dates';
import { createQueryClient } from '@/shared/api';

import { prefetchAvailableRooms } from './prefetch-available-rooms';
import { prefetchRooms } from './prefetch-rooms';

export const prefetchCatalog = async (params: PageSearchParams): Promise<DehydratedState> => {
  const search = resolveStaySearch(toSearchParams(params));
  if (search.kind === 'dated') return prefetchAvailableRooms(params, search.dates);
  if (search.kind === 'invalid') return dehydrate(createQueryClient());
  return prefetchRooms(params);
};
