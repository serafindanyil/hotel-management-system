import type { CallerIdentity } from '../../identity/index.js';

import { Controller, Get, Param, ParseUUIDPipe, Query } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiServiceUnavailableResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

import { CurrentIdentity, Public } from '../../identity/index.js';

import { RoomQueries } from '../application/room-queries.js';
import { RoomResponseMapper } from './room-response-mapper.js';
import { RoomListQuery } from './room-list.query.js';
import { RoomDetailsResponse, RoomSummaryResponse } from './room.response.js';

import { errorReply } from '../../../shared/error-reply.js';

const isManager = (caller: CallerIdentity | undefined): boolean => caller?.role === 'MANAGER';

// Open to every caller; a token, when sent, is verified and lets a manager see rooms off sale.
@Controller('rooms')
@Public()
@ApiBearerAuth()
export class RoomsController {
  constructor(
    private readonly queries: RoomQueries,
    private readonly mapper: RoomResponseMapper,
  ) {}

  @Get()
  @ApiOkResponse({ type: [RoomSummaryResponse], description: 'Rooms by nightly price, then number.' })
  @ApiBadRequestResponse(errorReply('A filter is invalid, or the minimum price exceeds the maximum.'))
  @ApiUnauthorizedResponse(errorReply('A token was sent but is invalid.'))
  @ApiForbiddenResponse(errorReply('includeOffSale was requested by a caller who is not a manager.'))
  @ApiServiceUnavailableResponse(errorReply('Firebase signing keys are unreachable.'))
  async list(
    @Query() query: RoomListQuery,
    @CurrentIdentity() caller: CallerIdentity | undefined,
  ): Promise<RoomSummaryResponse[]> {
    const rooms = await this.queries.list(query, { isManager: isManager(caller) });
    return rooms.map((room) => this.mapper.toSummary(room));
  }

  @Get(':roomId')
  @ApiOkResponse({ type: RoomDetailsResponse })
  @ApiBadRequestResponse(errorReply('The room id is not a UUID.'))
  @ApiUnauthorizedResponse(errorReply('A token was sent but is invalid.'))
  @ApiNotFoundResponse(errorReply('No such room, or it is off sale and the caller is not a manager.'))
  @ApiServiceUnavailableResponse(errorReply('Firebase signing keys are unreachable.'))
  async get(
    @Param('roomId', ParseUUIDPipe) roomId: string,
    @CurrentIdentity() caller: CallerIdentity | undefined,
  ): Promise<RoomDetailsResponse> {
    return this.mapper.toDetails(await this.queries.get(roomId, { isManager: isManager(caller) }));
  }
}
