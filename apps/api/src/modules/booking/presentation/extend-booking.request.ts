import { ApiProperty } from '@nestjs/swagger';

import { IsCalendarDate } from '../../../infrastructure/http/is-calendar-date.js';

export class ExtendBookingRequest {
  @ApiProperty({ example: '2027-03-15', description: 'The new departure day, YYYY-MM-DD; later than the current one.' })
  @IsCalendarDate()
  newCheckOut: string;
}
