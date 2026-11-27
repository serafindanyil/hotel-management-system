import type { MonthlyRevenueResponse } from '@/shared/types';

export const findMonthRevenue = (months: MonthlyRevenueResponse[], month: number): number =>
  months.find((entry) => entry.month === month)?.revenue.amountMinor ?? 0;
