import type { MonthTotal } from './report-queries.js';
import type { MonthlyRevenue } from './report-results.js';

import { Injectable } from '@nestjs/common';

import { ReportGenerator } from './report-generator.js';

import { Money } from '../../../shared/money.js';

type RevenueParams = { year: number };

const MONTHS = Array.from({ length: 12 }, (_, index) => index + 1);

// The takings per month of a year: the totals of the bookings checked out in that month of the hotel's time
// zone. All twelve months are listed; a month with no checkout counts zero.
@Injectable()
export class RevenueReport extends ReportGenerator<RevenueParams, MonthTotal[], MonthlyRevenue[]> {
  protected fetch(params: RevenueParams): Promise<MonthTotal[]> {
    return this.queries.checkedOutTotals(params.year, this.clock.timeZone);
  }

  protected aggregate(rows: MonthTotal[]): MonthlyRevenue[] {
    const totals = new Map(rows.map((row) => [row.month, row.totalMinor]));
    return MONTHS.map((month) => ({ month, revenue: Money.ofMinor(totals.get(month) ?? 0) }));
  }
}
