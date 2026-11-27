import type { RegularClientsActions, RegularClient, ReportStatus } from '../types/report-types';

import { useQuery } from '@tanstack/react-query';

import { readQueryStatus } from '@/shared/lib';
import { reportsRegularClientsQueryOptions } from '@/shared/types';

export const useRegularClientsReport = (): {
  state: ReportStatus<RegularClient[]>;
  actions: RegularClientsActions;
} => {
  const query = useQuery(reportsRegularClientsQueryOptions({}));
  const { isLoading, retry } = readQueryStatus([query]);

  return {
    state: {
      report: query.data,
      isLoading,
      isRefreshing: query.isPlaceholderData,
      hasFailed: query.isError,
    },
    actions: { retry },
  };
};
