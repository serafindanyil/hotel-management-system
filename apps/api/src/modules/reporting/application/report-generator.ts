import type { CalendarDate } from '../../../shared/calendar-date.js';

import { Injectable, Logger } from '@nestjs/common';

import { ReportQueries } from './report-queries.js';

import { Clock } from '../../../shared/clock.js';
import { getErrorClass } from '../../../shared/error-class.js';

// The fixed steps of every report: check the parameters, read today once, fetch the rows, aggregate them.
// A report supplies the fetch and the aggregation, and may tighten the check.
@Injectable()
export abstract class ReportGenerator<Params, Rows, Result> {
  private readonly logger = new Logger(this.constructor.name);

  constructor(
    protected readonly queries: ReportQueries,
    protected readonly clock: Clock,
  ) {}

  async generate(params: Params): Promise<Result> {
    this.validate(params);
    const today = this.clock.today();
    try {
      const rows = await this.fetch(params, today);
      return this.aggregate(rows, params);
    } catch (error) {
      this.logger.error({
        msg: 'report failed',
        reportName: this.constructor.name,
        errorClass: getErrorClass(error),
      });
      throw error;
    }
  }

  // Accepts every parameter set unless a report overrides it.
  protected validate(params: Params): void {
    void params;
  }

  protected abstract fetch(params: Params, today: CalendarDate): Promise<Rows>;

  protected abstract aggregate(rows: Rows, params: Params): Result;
}
