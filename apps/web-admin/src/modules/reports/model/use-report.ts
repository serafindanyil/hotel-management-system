import type { UseQueryOptions } from '@tanstack/react-query';
import type { ReportActions, ReportRange, ReportState } from '../types/report-types';

import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

import { ApiError, queryKeys } from '@/shared/api';
import { readQueryStatus } from '@/shared/lib';

import { RULE_VIOLATION_STATUS } from '../config/report-rules';
import { buildReportRoute } from '../lib/build-report-route';
import { parseReportRange } from '../lib/parse-report-range';

type ReportQueryKey = ReturnType<typeof queryKeys.endpoint>;

type ReportQueryBuilder<TReport> = (
  range: ReportRange,
) => UseQueryOptions<TReport, Error, TReport, ReportQueryKey>;

const readRangeError = (error: Error | null): string | undefined =>
  error instanceof ApiError && error.status === RULE_VIOLATION_STATUS ? error.message : undefined;

export const useReport = <TReport>(
  route: string,
  buildQuery: ReportQueryBuilder<TReport>,
): { state: ReportState<TReport>; actions: ReportActions } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const range = parseReportRange(searchParams);
  const query = useQuery({ ...buildQuery(range), placeholderData: keepPreviousData });
  const { isLoading, retry } = readQueryStatus([query]);
  const [lastLoaded, setLastLoaded] = useState<TReport>();

  if (query.data !== undefined && query.data !== lastLoaded) setLastLoaded(query.data);

  const rangeError = readRangeError(query.error);

  const handleApplyRange = (from: string, to: string): void => {
    router.replace(buildReportRoute(route, { from, to }));
  };

  return {
    state: {
      range,
      report: query.data ?? (rangeError === undefined ? undefined : lastLoaded),
      isLoading,
      isRefreshing: query.isPlaceholderData,
      hasFailed: query.isError && rangeError === undefined,
      rangeError,
    },
    actions: { applyRange: handleApplyRange, retry },
  };
};
