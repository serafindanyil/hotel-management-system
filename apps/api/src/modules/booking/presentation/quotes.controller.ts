import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiOkResponse,
  ApiServiceUnavailableResponse,
  ApiUnauthorizedResponse,
  ApiUnprocessableEntityResponse,
} from '@nestjs/swagger';

import { Public } from '../../identity/index.js';

import { BookingService } from '../application/booking-service.js';
import { toQuoteResponse } from './quote-response.mapper.js';
import { QuoteRequest } from './quote.request.js';
import { QuoteResponse } from './quote.response.js';

import { CalendarDate } from '../../../shared/calendar-date.js';
import { errorReply } from '../../../shared/error-reply.js';

// Open to every caller; a token, when sent, is verified.
@Controller('quotes')
@Public()
@ApiBearerAuth()
export class QuotesController {
  constructor(private readonly bookings: BookingService) {}

  @Post()
  @HttpCode(200)
  @ApiOkResponse({ type: QuoteResponse, description: 'The room line, one line per service and the total.' })
  @ApiBadRequestResponse(errorReply('A field is invalid.'))
  @ApiUnauthorizedResponse(errorReply('A token was sent but is invalid.'))
  @ApiUnprocessableEntityResponse(
    errorReply('The stay breaks a rule, the room or a service is not on sale, or the room is too small.'),
  )
  @ApiServiceUnavailableResponse(errorReply('Firebase signing keys are unreachable.'))
  async quote(@Body() request: QuoteRequest): Promise<QuoteResponse> {
    const quote = await this.bookings.quote({
      roomId: request.roomId,
      checkIn: CalendarDate.parse(request.checkIn),
      checkOut: CalendarDate.parse(request.checkOut),
      guests: request.guests,
      serviceIds: request.serviceIds,
    });
    return toQuoteResponse(quote);
  }
}
