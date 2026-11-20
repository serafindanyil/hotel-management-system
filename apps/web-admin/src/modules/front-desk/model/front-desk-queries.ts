import type { QueryClient } from '@tanstack/react-query';

import { frontDeskListQueryOptions } from '@/shared/types';

import { FRONT_DESK_STALE_TIME_MS } from '../config/front-desk-rules';

const FRONT_DESK_QUERY_ROOT = [frontDeskListQueryOptions().queryKey[0]] as const;

export const frontDeskQueryOptions = (date?: string) => ({
  ...frontDeskListQueryOptions({ date }),
  staleTime: FRONT_DESK_STALE_TIME_MS,
  retry: false,
});

export const invalidateFrontDeskQueries = (queryClient: QueryClient): Promise<unknown> =>
  queryClient.invalidateQueries({ queryKey: FRONT_DESK_QUERY_ROOT });
