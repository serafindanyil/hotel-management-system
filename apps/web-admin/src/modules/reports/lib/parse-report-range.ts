import type { ParamSource, ReportRange } from '../types/report-types';

import { parseDateParam, todayInHotelZone } from '@/shared/lib';

import { REPORT_FROM_PARAM, REPORT_TO_PARAM } from '../config/report-rules';

const pad = (value: number): string => String(value).padStart(2, '0');

const buildCurrentMonthRange = (): ReportRange => {
  const [year, month] = todayInHotelZone().split('-').map(Number);
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const prefix = `${year}-${pad(month)}`;
  return { from: `${prefix}-01`, to: `${prefix}-${pad(lastDay)}` };
};

export const parseReportRange = (searchParams: ParamSource): ReportRange => {
  const from = parseDateParam(searchParams.get(REPORT_FROM_PARAM));
  const to = parseDateParam(searchParams.get(REPORT_TO_PARAM));
  return from !== undefined && to !== undefined ? { from, to } : buildCurrentMonthRange();
};
