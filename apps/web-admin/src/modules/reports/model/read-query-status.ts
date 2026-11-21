type ReportQueryResult = {
  data: unknown;
  isError: boolean;
  refetch: () => Promise<unknown>;
};

type QueryStatus = {
  isLoading: boolean;
  hasFailed: boolean;
  retry: () => void;
};

export const readQueryStatus = (query: ReportQueryResult): QueryStatus => ({
  isLoading: query.data === undefined && !query.isError,
  hasFailed: query.isError,
  retry: () => {
    void query.refetch();
  },
});
