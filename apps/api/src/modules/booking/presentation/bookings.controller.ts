import type { CallerIdentity } from '../../identity/index.js';

import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiServiceUnavailableResponse,
  ApiUnauthorizedResponse,
  ApiUnprocessableEntityResponse,
} from '@nestjs/swagger';

import { CurrentIdentity } from '../../identity/index.js';

import { BookingService } from '../application/booking-service.js';
import { BookingResponseMapper } from './booking-response.mapper.js';
import { BookingResponse } from './booking.response.js';
import { CreateBookingRequest } from './create-booking.request.js';

import { CalendarDate } from '../../../shared/calendar-date.js';
import { errorReply } from '../../../shared/error-reply.js';
import { ForbiddenError } from '../../../shared/forbidden-error.js';

@Controller('bookings')
@ApiBearerAuth()
export class BookingsController {
  constructor(
    private readonly bookings: BookingService,
    private readonly mapper: BookingResponseMapper,
  ) {}

  @Post()
  @HttpCode(201)
  @ApiCreatedResponse({ type: BookingResponse, description: 'The booking, waiting for confirmation.' })
  @ApiBadRequestResponse(errorReply('A field is invalid, or the quoted prices do not match the requested services.'))
  @ApiUnauthorizedResponse(errorReply('Missing or invalid token, or the user is not synced.'))
  @ApiForbiddenResponse(errorReply('The caller has no user record.'))
  @ApiConflictResponse(errorReply('ROOM_UNAVAILABLE: the room is booked for some of these nights.'))
  @ApiUnprocessableEntityResponse(
    errorReply(
      'The stay breaks a rule, the room or a service is not on sale, the room is too small, a quoted price changed, or the guest already has 3 bookings waiting for confirmation.',
    ),
  )
  @ApiServiceUnavailableResponse(errorReply('The booking service is busy, or Firebase signing keys are unreachable.'))
  async create(
    @Body() request: CreateBookingRequest,
    @CurrentIdentity() caller: CallerIdentity | undefined,
  ): Promise<BookingResponse> {
    if (caller === undefined || caller.userId === null) throw new ForbiddenError();
    const view = await this.bookings.createForGuest(
      { userId: caller.userId, role: caller.role },
      {
        roomId: request.roomId,
        checkIn: CalendarDate.parse(request.checkIn),
        checkOut: CalendarDate.parse(request.checkOut),
        guests: request.guests,
        serviceIds: request.serviceIds,
        quoted: {
          nightlyRateMinor: request.quotedNightlyRateMinor,
          servicePrices: new Map(
            request.quotedServicePrices.map((price) => [price.serviceId, price.unitPriceMinor]),
          ),
          totalMinor: request.quotedTotalMinor,
        },
      },
    );
    return this.mapper.toResponse(view);
  }
}
