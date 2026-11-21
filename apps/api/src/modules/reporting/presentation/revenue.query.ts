import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, Max, Min } from 'class-validator';

const MIN_REPORT_YEAR = 2000;
const MAX_REPORT_YEAR = 2100;
const YEAR_MESSAGE = `year must be a whole number from ${MIN_REPORT_YEAR} to ${MAX_REPORT_YEAR}.`;

export class RevenueQuery {
  @ApiProperty({
    type: 'integer',
    minimum: MIN_REPORT_YEAR,
    maximum: MAX_REPORT_YEAR,
    example: 2025,
    description: 'The calendar year, in the hotel time zone.',
  })
  @Type(() => Number)
  @IsInt({ message: YEAR_MESSAGE })
  @Min(MIN_REPORT_YEAR, { message: YEAR_MESSAGE })
  @Max(MAX_REPORT_YEAR, { message: YEAR_MESSAGE })
  year: number;
}
