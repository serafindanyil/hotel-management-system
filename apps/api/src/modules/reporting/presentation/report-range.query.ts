import { ApiProperty } from '@nestjs/swagger';

import { MAX_REPORT_RANGE_DAYS } from '../application/range-report.js';

import { IsCalendarDate } from '../../../infrastructure/http/is-calendar-date.js';

export class ReportRangeQuery {
  @ApiProperty({ example: '2025-06-01', description: 'First day of the range, YYYY-MM-DD.' })
  @IsCalendarDate()
  from: string;

  @ApiProperty({
    example: '2025-06-30',
    description: `Last day of the range, YYYY-MM-DD; not before the first day, at most ${MAX_REPORT_RANGE_DAYS} days after it.`,
  })
  @IsCalendarDate()
  to: string;
}
