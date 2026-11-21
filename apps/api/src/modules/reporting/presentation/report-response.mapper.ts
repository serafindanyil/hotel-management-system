import type {
  CategoryPopularity,
  MonthlyRevenue,
  OccupancyResult,
  RegularClient,
} from '../application/report-results.js';
import type { CategoryPopularityResponse } from './category-popularity.response.js';
import type { MonthlyRevenueResponse } from './monthly-revenue.response.js';
import type { OccupancyReportResponse } from './occupancy.response.js';
import type { RegularClientResponse } from './regular-client.response.js';

import { MoneyResponse } from '../../../infrastructure/http/money.response.js';

export const toOccupancyResponse = (result: OccupancyResult): OccupancyReportResponse => ({
  from: result.from.toString(),
  to: result.to.toString(),
  overall: result.overall,
  byCategory: result.byCategory,
  byDay: result.byDay.map((day) => ({ ...day, date: day.date.toString() })),
});

export const toCategoryPopularityResponse = (rows: CategoryPopularity[]): CategoryPopularityResponse[] =>
  rows.map((row) => ({ category: row.category, bookings: row.bookings, nights: row.nights }));

export const toMonthlyRevenueResponse = (rows: MonthlyRevenue[]): MonthlyRevenueResponse[] =>
  rows.map((row) => ({ month: row.month, revenue: MoneyResponse.from(row.revenue) }));

export const toRegularClientResponse = (rows: RegularClient[]): RegularClientResponse[] =>
  rows.map((row) => ({
    guestId: row.guestId,
    name: row.name,
    email: row.email,
    stays: row.stays,
    nights: row.nights,
    totalSpent: MoneyResponse.from(row.totalSpent),
    bonusPoints: row.bonusPoints,
    lastStayDate: row.lastStayDate.toString(),
  }));
