import { queryOptions } from '@tanstack/react-query';

import { meSync } from '@/shared/types';

export const ME_QUERY_ROOT = 'me';

export const meQueryOptions = (firebaseUid: string) =>
  queryOptions({
    queryKey: [ME_QUERY_ROOT, firebaseUid] as const,
    queryFn: ({ signal }) => meSync({}, { signal }),
    staleTime: 0,
  });
