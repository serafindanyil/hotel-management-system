import type { RevenueActions, RevenueState } from '../types/report-types';

import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useRouter, useSearchParams } from 'next/navigation';

import { ROUTES } from '@/shared/config';
import { readQueryStatus } from '@/shared/lib';
import { reportsRevenueQueryOptions } from '@/shared/types';

import { REPORT_YEAR_PARAM } from '../config/report-rules';
import { parseReportYear } from '../lib/parse-report-year';

export const useRevenueReport = (): { state: RevenueState; actions: RevenueActions } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const year = parseReportYear(searchParams);
  const query = useQuery({
    ...reportsRevenueQueryOptions({ year }),
    placeholderData: keepPreviousData,
  });
  const { isLoading, retry } = readQueryStatus([query]);

  const handleChangeYear = (nextYear: number): void => {
    router.replace(`${ROUTES.reportsRevenue}?${REPORT_YEAR_PARAM}=${nextYear}`);
  };

  return {
    state: {
      year,
      report: query.data,
      isLoading,
      isRefreshing: query.isPlaceholderData,
      hasFailed: query.isError,
    },
    actions: { changeYear: handleChangeYear, retry },
  };
};
