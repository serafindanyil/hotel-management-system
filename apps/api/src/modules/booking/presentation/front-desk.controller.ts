import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiForbiddenResponse,
  ApiOkResponse,
  ApiServiceUnavailableResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

import { ManagerOnly } from '../../identity/index.js';

import { BookingQueries } from '../application/booking-queries.js';
import { BookingResponseMapper } from './booking-response.mapper.js';
import { FrontDeskResponse } from './booking.response.js';
import { FrontDeskQuery } from './front-desk.query.js';

import { CalendarDate } from '../../../shared/calendar-date.js';
import { errorReply } from '../../../shared/error-reply.js';

@Controller('front-desk')
@ApiBearerAuth()
export class FrontDeskController {
  constructor(
    private readonly queries: BookingQueries,
    private readonly mapper: BookingResponseMapper,
  ) {}

  @Get()
  @ManagerOnly()
  @ApiOkResponse({
    type: FrontDeskResponse,
    description:
      'Four lists for the date, each booking with the guest\'s email: pending bookings that end after it, arrivals (confirmed stays covering its night), guests in the hotel (checked in, ending after it) and departures (checked in, ending on or before it).',
  })
  @ApiBadRequestResponse(errorReply('The date is not a real date written YYYY-MM-DD.'))
  @ApiUnauthorizedResponse(errorReply('Missing or invalid token, or the user is not synced.'))
  @ApiForbiddenResponse(errorReply('The caller is not a manager.'))
  @ApiServiceUnavailableResponse(errorReply('Firebase signing keys are unreachable.'))
  async list(@Query() query: FrontDeskQuery): Promise<FrontDeskResponse> {
    const view = await this.queries.frontDesk(query.date === undefined ? undefined : CalendarDate.parse(query.date));
    return this.mapper.toFrontDesk(view);
  }
}
