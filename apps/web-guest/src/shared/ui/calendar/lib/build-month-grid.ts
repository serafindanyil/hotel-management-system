import type { MonthCell, ViewedMonth } from '../types/calendar';

import { DAY_MS } from '@/shared/config';
import { toIsoDate } from '@/shared/lib';

import { DAYS_PER_WEEK, MONTH_GRID_CELL_COUNT } from '../config/calendar-config';

const getMondayOffset = (firstDay: Date): number =>
  (firstDay.getUTCDay() + DAYS_PER_WEEK - 1) % DAYS_PER_WEEK;

export const buildMonthGrid = ({ year, month }: ViewedMonth): MonthCell[] => {
  const firstDay = new Date(Date.UTC(year, month, 1));
  const gridStartMs = firstDay.getTime() - getMondayOffset(firstDay) * DAY_MS;

  return Array.from({ length: MONTH_GRID_CELL_COUNT }, (_, offset) => {
    const date = new Date(gridStartMs + offset * DAY_MS);
    return {
      iso: toIsoDate(date),
      day: date.getUTCDate(),
      isOutside: date.getUTCMonth() !== month,
    };
  });
};
