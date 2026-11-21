import { ROUTES } from '@/shared/config';
import { reportsOccupancyQueryOptions } from '@/shared/types';

import { useReport } from './use-report';

export const useOccupancyReport = () =>
  useReport(ROUTES.reportsOccupancy, reportsOccupancyQueryOptions);
