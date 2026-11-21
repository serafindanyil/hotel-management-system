import { MoneyResponse } from '../../../infrastructure/http/money.response.js';

export class MonthlyRevenueResponse {
  // 1 for January to 12 for December.
  month: number;

  // The totals of the bookings checked out in that month.
  revenue: MoneyResponse;
}
