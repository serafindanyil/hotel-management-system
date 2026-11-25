import type { QueryLike, QueryStatus } from '@/shared/types';

export const readQueryStatus = (queries: QueryLike[]): QueryStatus => {
  const hasFailed = queries.some((query) => query.isError && query.data === undefined);

  return {
    isLoading: !hasFailed && queries.some((query) => query.data === undefined),
    hasFailed,
    retry: () => {
      queries.filter((query) => query.isError).forEach((query) => void query.refetch());
    },
  };
};
