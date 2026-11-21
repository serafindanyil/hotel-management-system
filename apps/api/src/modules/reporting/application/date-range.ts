import type { CalendarDate } from '../../../shared/calendar-date.js';

// A span of calendar days with both ends included.
export class DateRange {
  constructor(
    readonly from: CalendarDate,
    readonly to: CalendarDate,
  ) {}

  // The number of days from the first to the last, both counted; zero or less when the range is inverted.
  days(): number {
    return this.from.daysUntil(this.to) + 1;
  }

  isInverted(): boolean {
    return this.to.isBefore(this.from);
  }
}
