import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiOkResponse,
  ApiServiceUnavailableResponse,
  ApiUnauthorizedResponse,
  ApiUnprocessableEntityResponse,
} from '@nestjs/swagger';

import { RoomResponseMapper, RoomSummaryResponse } from '../../catalog/index.js';
import { Public } from '../../identity/index.js';

import { BookingService } from '../application/booking-service.js';
import { AvailabilitySearchQuery } from './availability-search.query.js';

import { CalendarDate } from '../../../shared/calendar-date.js';
import { errorReply } from '../../../shared/error-reply.js';

// Open to every caller; a token, when sent, is verified.
@Controller('availability')
@Public()
@ApiBearerAuth()
export class AvailabilityController {
  constructor(
    private readonly bookings: BookingService,
    private readonly mapper: RoomResponseMapper,
  ) {}

  @Get()
  @ApiOkResponse({
    type: [RoomSummaryResponse],
    description: 'Rooms on sale with no holding booking on any night of the stay, by nightly price, then number.',
  })
  @ApiBadRequestResponse(errorReply('A date or a filter is invalid, or the minimum price exceeds the maximum.'))
  @ApiUnauthorizedResponse(errorReply('A token was sent but is invalid.'))
  @ApiUnprocessableEntityResponse(
    errorReply('The stay ends before it starts, starts in the past, exceeds 30 nights or starts over 365 days ahead.'),
  )
  @ApiServiceUnavailableResponse(errorReply('Firebase signing keys are unreachable.'))
  async search(@Query() query: AvailabilitySearchQuery): Promise<RoomSummaryResponse[]> {
    const { checkIn, checkOut, ...filters } = query;
    const rooms = await this.bookings.searchAvailable({
      ...filters,
      checkIn: CalendarDate.parse(checkIn),
      checkOut: CalendarDate.parse(checkOut),
    });
    return rooms.map((room) => this.mapper.toSummary(room));
  }
}
