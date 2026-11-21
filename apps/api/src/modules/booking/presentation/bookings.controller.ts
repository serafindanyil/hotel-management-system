import type { CallerIdentity } from '../../identity/index.js';

import { Body, Controller, Get, HttpCode, Param, ParseUUIDPipe, Post } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiServiceUnavailableResponse,
  ApiUnauthorizedResponse,
  ApiUnprocessableEntityResponse,
} from '@nestjs/swagger';

import { CurrentIdentity, ManagerOnly } from '../../identity/index.js';

import { BookingQueries } from '../application/booking-queries.js';
import { BookingService } from '../application/booking-service.js';
import { BookingResponseMapper } from './booking-response.mapper.js';
import { BookingDetailsResponse, BookingResponse } from './booking.response.js';
import { CreateBookingRequest } from './create-booking.request.js';
import { ExtendBookingRequest } from './extend-booking.request.js';
import { toQuoteResponse } from './quote-response.mapper.js';
import { QuoteResponse } from './quote.response.js';

import { CalendarDate } from '../../../shared/calendar-date.js';
import { errorReply } from '../../../shared/error-reply.js';
import { ForbiddenError } from '../../../shared/forbidden-error.js';

@Controller('bookings')
@ApiBearerAuth()
export class BookingsController {
  constructor(
    private readonly bookings: BookingService,
    private readonly queries: BookingQueries,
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

  @Get('mine')
  @ApiOkResponse({ type: [BookingResponse], description: 'The caller\'s bookings, latest check-in first.' })
  @ApiUnauthorizedResponse(errorReply('Missing or invalid token, or the user is not synced.'))
  @ApiServiceUnavailableResponse(errorReply('Firebase signing keys are unreachable.'))
  async listMine(@CurrentIdentity() caller: CallerIdentity | undefined): Promise<BookingResponse[]> {
    if (caller === undefined || caller.userId === null) throw new ForbiddenError();
    const views = await this.queries.listMine({ userId: caller.userId, role: caller.role });
    return views.map((view) => this.mapper.toResponse(view));
  }

  @Get(':bookingId')
  @ApiOkResponse({
    type: BookingDetailsResponse,
    description: 'The booking with its history; a manager also gets each entry\'s actor and the guest\'s email.',
  })
  @ApiBadRequestResponse(errorReply('The booking id is not a UUID.'))
  @ApiUnauthorizedResponse(errorReply('Missing or invalid token, or the user is not synced.'))
  @ApiNotFoundResponse(
    errorReply('No such booking, or it belongs to another guest and the caller is not a manager.'),
  )
  @ApiServiceUnavailableResponse(errorReply('Firebase signing keys are unreachable.'))
  async getDetails(
    @Param('bookingId', ParseUUIDPipe) bookingId: string,
    @CurrentIdentity() caller: CallerIdentity | undefined,
  ): Promise<BookingDetailsResponse> {
    if (caller === undefined || caller.userId === null) throw new ForbiddenError();
    const view = await this.queries.getDetails(bookingId, { userId: caller.userId, role: caller.role });
    return this.mapper.toDetails(view);
  }

  @Post(':bookingId/cancel')
  @HttpCode(200)
  @ApiOkResponse({ type: BookingResponse, description: 'The cancelled booking.' })
  @ApiBadRequestResponse(errorReply('The booking id is not a UUID.'))
  @ApiUnauthorizedResponse(errorReply('Missing or invalid token, or the user is not synced.'))
  @ApiNotFoundResponse(
    errorReply('No such booking, or it belongs to another guest and the caller is not a manager.'),
  )
  @ApiConflictResponse(
    errorReply('INVALID_BOOKING_STATE: the booking does not allow a cancel; currentStatus holds its status.'),
  )
  @ApiUnprocessableEntityResponse(
    errorReply('The guest\'s free cancellation window for this confirmed booking has closed.'),
  )
  @ApiServiceUnavailableResponse(errorReply('The booking service is busy, or Firebase signing keys are unreachable.'))
  async cancel(
    @Param('bookingId', ParseUUIDPipe) bookingId: string,
    @CurrentIdentity() caller: CallerIdentity | undefined,
  ): Promise<BookingResponse> {
    if (caller === undefined || caller.userId === null) throw new ForbiddenError();
    const view = await this.bookings.cancel(bookingId, { userId: caller.userId, role: caller.role });
    return this.mapper.toResponse(view);
  }

  @Post(':bookingId/extension-quote')
  @HttpCode(200)
  @ApiOkResponse({ type: QuoteResponse, description: 'The whole stay with the new check-out, at the booking\'s own prices.' })
  @ApiBadRequestResponse(errorReply('The booking id is not a UUID, or newCheckOut is not a real date.'))
  @ApiUnauthorizedResponse(errorReply('Missing or invalid token, or the user is not synced.'))
  @ApiNotFoundResponse(errorReply('No such booking, or it belongs to another user.'))
  @ApiConflictResponse(
    errorReply(
      'INVALID_BOOKING_STATE: the booking does not allow an extension; ROOM_UNAVAILABLE: an added night is booked.',
    ),
  )
  @ApiUnprocessableEntityResponse(
    errorReply('The new check-out is not later than the current one, or the stay would pass 30 nights.'),
  )
  @ApiServiceUnavailableResponse(errorReply('Firebase signing keys are unreachable.'))
  async extensionQuote(
    @Param('bookingId', ParseUUIDPipe) bookingId: string,
    @Body() request: ExtendBookingRequest,
    @CurrentIdentity() caller: CallerIdentity | undefined,
  ): Promise<QuoteResponse> {
    if (caller === undefined || caller.userId === null) throw new ForbiddenError();
    const quote = await this.bookings.extensionQuote(
      bookingId,
      CalendarDate.parse(request.newCheckOut),
      { userId: caller.userId, role: caller.role },
    );
    return toQuoteResponse(quote);
  }

  @Post(':bookingId/extend')
  @HttpCode(200)
  @ApiOkResponse({ type: BookingResponse, description: 'The booking with its new check-out, lines and total.' })
  @ApiBadRequestResponse(errorReply('The booking id is not a UUID, or newCheckOut is not a real date.'))
  @ApiUnauthorizedResponse(errorReply('Missing or invalid token, or the user is not synced.'))
  @ApiNotFoundResponse(errorReply('No such booking, or it belongs to another user.'))
  @ApiConflictResponse(
    errorReply(
      'INVALID_BOOKING_STATE: the booking does not allow an extension; ROOM_UNAVAILABLE: an added night is booked.',
    ),
  )
  @ApiUnprocessableEntityResponse(
    errorReply('The new check-out is not later than the current one, or the stay would pass 30 nights.'),
  )
  @ApiServiceUnavailableResponse(errorReply('The booking service is busy, or Firebase signing keys are unreachable.'))
  async extend(
    @Param('bookingId', ParseUUIDPipe) bookingId: string,
    @Body() request: ExtendBookingRequest,
    @CurrentIdentity() caller: CallerIdentity | undefined,
  ): Promise<BookingResponse> {
    if (caller === undefined || caller.userId === null) throw new ForbiddenError();
    const view = await this.bookings.extend(bookingId, CalendarDate.parse(request.newCheckOut), {
      userId: caller.userId,
      role: caller.role,
    });
    return this.mapper.toResponse(view);
  }

  @Post(':bookingId/confirm')
  @HttpCode(200)
  @ManagerOnly()
  @ApiOkResponse({ type: BookingResponse, description: 'The confirmed booking.' })
  @ApiBadRequestResponse(errorReply('The booking id is not a UUID.'))
  @ApiNotFoundResponse(errorReply('No such booking.'))
  @ApiConflictResponse(
    errorReply(
      'INVALID_BOOKING_STATE: the booking is not pending or its stay has ended; currentStatus holds its status.',
    ),
  )
  async confirm(
    @Param('bookingId', ParseUUIDPipe) bookingId: string,
    @CurrentIdentity() caller: CallerIdentity | undefined,
  ): Promise<BookingResponse> {
    if (caller === undefined || caller.userId === null) throw new ForbiddenError();
    const view = await this.bookings.confirm(bookingId, { userId: caller.userId, role: caller.role });
    return this.mapper.toResponse(view);
  }

  @Post(':bookingId/check-in')
  @HttpCode(200)
  @ManagerOnly()
  @ApiOkResponse({ type: BookingResponse, description: 'The checked-in booking.' })
  @ApiBadRequestResponse(errorReply('The booking id is not a UUID.'))
  @ApiUnauthorizedResponse(errorReply('Missing or invalid token, or the user is not synced.'))
  @ApiForbiddenResponse(errorReply('The caller is not a manager.'))
  @ApiNotFoundResponse(errorReply('No such booking.'))
  @ApiConflictResponse(
    errorReply(
      'INVALID_BOOKING_STATE: the booking is not confirmed or today is outside its check-in dates; currentStatus holds its status and the message names the open dates.',
    ),
  )
  @ApiServiceUnavailableResponse(errorReply('The booking service is busy, or Firebase signing keys are unreachable.'))
  async checkIn(
    @Param('bookingId', ParseUUIDPipe) bookingId: string,
    @CurrentIdentity() caller: CallerIdentity | undefined,
  ): Promise<BookingResponse> {
    if (caller === undefined || caller.userId === null) throw new ForbiddenError();
    const view = await this.bookings.checkIn(bookingId, { userId: caller.userId, role: caller.role });
    return this.mapper.toResponse(view);
  }

  @Post(':bookingId/check-out')
  @HttpCode(200)
  @ManagerOnly()
  @ApiOkResponse({ type: BookingResponse, description: 'The checked-out booking.' })
  @ApiBadRequestResponse(errorReply('The booking id is not a UUID.'))
  @ApiUnauthorizedResponse(errorReply('Missing or invalid token, or the user is not synced.'))
  @ApiForbiddenResponse(errorReply('The caller is not a manager.'))
  @ApiNotFoundResponse(errorReply('No such booking.'))
  @ApiConflictResponse(
    errorReply('INVALID_BOOKING_STATE: the booking is not checked in; currentStatus holds its status.'),
  )
  @ApiServiceUnavailableResponse(errorReply('The booking service is busy, or Firebase signing keys are unreachable.'))
  async checkOut(
    @Param('bookingId', ParseUUIDPipe) bookingId: string,
    @CurrentIdentity() caller: CallerIdentity | undefined,
  ): Promise<BookingResponse> {
    if (caller === undefined || caller.userId === null) throw new ForbiddenError();
    const view = await this.bookings.checkOut(bookingId, { userId: caller.userId, role: caller.role });
    return this.mapper.toResponse(view);
  }
}
