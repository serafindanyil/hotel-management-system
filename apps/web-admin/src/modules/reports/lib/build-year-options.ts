import { currentYearInHotelZone } from '@/shared/lib';

import { MIN_REPORT_YEAR } from '../config/report-rules';

export const buildYearOptions = (selectedYear: number): number[] => {
  const latestYear = Math.max(currentYearInHotelZone() + 1, selectedYear);
  return Array.from({ length: latestYear - MIN_REPORT_YEAR + 1 }, (_, index) => latestYear - index);
};
