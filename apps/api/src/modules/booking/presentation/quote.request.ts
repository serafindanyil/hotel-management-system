import { ApiProperty } from '@nestjs/swagger';
import { ArrayMaxSize, ArrayUnique, IsArray, IsInt, IsUUID, Max, Min } from 'class-validator';

import { IsCalendarDate } from '../../../infrastructure/http/is-calendar-date.js';

const MAX_GUESTS = 10;
const MAX_SERVICES = 10;

export class QuoteRequest {
  @ApiProperty({ format: 'uuid' })
  @IsUUID()
  roomId: string;

  @ApiProperty({ example: '2027-03-10', description: 'First night, YYYY-MM-DD.' })
  @IsCalendarDate()
  checkIn: string;

  @ApiProperty({ example: '2027-03-12', description: 'Departure day, YYYY-MM-DD; not a night.' })
  @IsCalendarDate()
  checkOut: string;

  @ApiProperty({ type: 'integer', minimum: 1, maximum: MAX_GUESTS })
  @IsInt()
  @Min(1)
  @Max(MAX_GUESTS)
  guests: number;

  @ApiProperty({ type: [String], format: 'uuid', maxItems: MAX_SERVICES, uniqueItems: true })
  @IsArray()
  @ArrayMaxSize(MAX_SERVICES)
  @ArrayUnique()
  @IsUUID('all', { each: true })
  serviceIds: string[];
}
