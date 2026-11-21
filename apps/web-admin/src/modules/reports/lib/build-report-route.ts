import type { ReportRange } from '../types/report-types';

import { REPORT_FROM_PARAM, REPORT_TO_PARAM } from '../config/report-rules';

export const buildReportRoute = (route: string, { from, to }: ReportRange): string =>
  `${route}?${REPORT_FROM_PARAM}=${from}&${REPORT_TO_PARAM}=${to}`;
