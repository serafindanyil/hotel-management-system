import { queryOptions } from '@tanstack/react-query';

import { meSync } from '@/shared/types';

const ME_QUERY_KEY_ROOT = 'me';

export const meQueryOptions = (firebaseUid: string) =>
  queryOptions({
    queryKey: [ME_QUERY_KEY_ROOT, firebaseUid] as const,
    queryFn: ({ signal }) => meSync({}, { signal }),
    staleTime: 0,
  });
