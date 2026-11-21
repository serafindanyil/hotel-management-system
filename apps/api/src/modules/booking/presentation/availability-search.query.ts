import { ApiProperty, PickType } from '@nestjs/swagger';

import { RoomListQuery } from '../../catalog/index.js';

import { IsCalendarDate } from '../../../infrastructure/http/is-calendar-date.js';

// The room filters keep the rules of the room list; the stay dates are added.
export class AvailabilitySearchQuery extends PickType(RoomListQuery, [
  'category',
  'minPriceMinor',
  'maxPriceMinor',
  'guests',
  'amenities',
] as const) {
  @ApiProperty({ example: '2027-03-10', description: 'First night, YYYY-MM-DD.' })
  @IsCalendarDate()
  checkIn: string;

  @ApiProperty({ example: '2027-03-12', description: 'Departure day, YYYY-MM-DD; not a night.' })
  @IsCalendarDate()
  checkOut: string;
}
