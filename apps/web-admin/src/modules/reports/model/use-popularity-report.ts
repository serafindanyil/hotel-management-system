import { ROUTES } from '@/shared/config';
import { reportsCategoryPopularityQueryOptions } from '@/shared/types';

import { useReport } from './use-report';

export const usePopularityReport = () =>
  useReport(ROUTES.reportsPopularity, reportsCategoryPopularityQueryOptions);
