import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional } from 'class-validator';

import { IsCalendarDate } from '../../../infrastructure/http/is-calendar-date.js';

export class FrontDeskQuery {
  @ApiPropertyOptional({ example: '2027-03-06', description: 'The date to list from, YYYY-MM-DD; the hotel\'s today when omitted.' })
  @IsOptional()
  @IsCalendarDate()
  date?: string;
}
