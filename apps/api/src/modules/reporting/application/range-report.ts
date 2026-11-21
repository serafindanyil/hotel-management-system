import type { DateRange } from './date-range.js';

import { Injectable } from '@nestjs/common';

import { ReportGenerator } from './report-generator.js';
import { ReportRangeError } from './report-range-error.js';

export const MAX_REPORT_RANGE_DAYS = 366;

// A report over a range of days: the range must not be inverted and covers at most a leap year.
@Injectable()
export abstract class RangeReport<Rows, Result> extends ReportGenerator<DateRange, Rows, Result> {
  protected override validate(range: DateRange): void {
    if (range.isInverted()) {
      throw new ReportRangeError('The report range must end on or after its start.');
    }
    if (range.days() > MAX_REPORT_RANGE_DAYS) {
      throw new ReportRangeError(`A report range covers at most ${MAX_REPORT_RANGE_DAYS} days.`);
    }
  }
}
