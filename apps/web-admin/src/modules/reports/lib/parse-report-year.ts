import type { ParamSource } from '../types/report-types';

import { currentYearInHotelZone, isWholeNumberInRange } from '@/shared/lib';

import { MAX_REPORT_YEAR, MIN_REPORT_YEAR, REPORT_YEAR_PARAM } from '../config/report-rules';

const YEAR_RANGE = { min: MIN_REPORT_YEAR, max: MAX_REPORT_YEAR };

export const parseReportYear = (searchParams: ParamSource): number => {
  const value = searchParams.get(REPORT_YEAR_PARAM);
  return value !== null && isWholeNumberInRange(value, YEAR_RANGE)
    ? Number(value)
    : currentYearInHotelZone();
};
