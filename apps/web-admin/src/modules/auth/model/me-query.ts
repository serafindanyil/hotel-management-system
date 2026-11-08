import { queryOptions } from '@tanstack/react-query';

import { meSync } from '@/shared/types';

export const meQueryOptions = (firebaseUid: string) =>
  queryOptions({
    queryKey: ['me', firebaseUid] as const,
    queryFn: ({ signal }) => meSync({}, { signal }),
    staleTime: 0,
  });
