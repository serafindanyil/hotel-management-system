import type { CalendarDate } from '../../../shared/calendar-date.js';
import type { DateRange } from './date-range.js';
import type { CategoryBookings } from './report-queries.js';
import type { CategoryPopularity } from './report-results.js';

import { Injectable } from '@nestjs/common';

import { ROOM_CATEGORIES } from '../../catalog/index.js';

import { RangeReport } from './range-report.js';

// Bookings and booked nights per room category for the stays that begin in the range.
@Injectable()
export class CategoryPopularityReport extends RangeReport<CategoryBookings[], CategoryPopularity[]> {
  protected fetch(range: DateRange, today: CalendarDate): Promise<CategoryBookings[]> {
    return this.queries.categoryBookings(range, today);
  }

  protected aggregate(rows: CategoryBookings[]): CategoryPopularity[] {
    return ROOM_CATEGORIES.map((category) => {
      const row = rows.find((candidate) => candidate.category === category);
      return { category, bookings: row?.bookings ?? 0, nights: row?.nights ?? 0 };
    });
  }
}
