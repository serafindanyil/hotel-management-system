import type { RegularClientsActions, RegularClient, ReportStatus } from '../types/report-types';

import { useQuery } from '@tanstack/react-query';

import { reportsRegularClientsQueryOptions } from '@/shared/types';

import { readQueryStatus } from './read-query-status';

export const useRegularClientsReport = (): {
  state: ReportStatus<RegularClient[]>;
  actions: RegularClientsActions;
} => {
  const query = useQuery(reportsRegularClientsQueryOptions({}));
  const { isLoading, hasFailed, retry } = readQueryStatus(query);

  return {
    state: { report: query.data, isLoading, hasFailed },
    actions: { retry },
  };
};
