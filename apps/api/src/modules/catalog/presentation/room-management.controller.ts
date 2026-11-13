import type { CallerIdentity } from '../../identity/index.js';

import { Body, Controller, HttpCode, HttpStatus, Param, ParseUUIDPipe, Patch, Post } from '@nestjs/common';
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

import { CurrentIdentity, Roles } from '../../identity/index.js';

import { RoomService } from '../application/room.service.js';
import { CreateRoomRequest } from './create-room.request.js';
import { RoomResponseMapper } from './room-response-mapper.js';
import { RoomDetailsResponse } from './room.response.js';
import { RequireOneChangePipe, UpdateRoomRequest } from './update-room.request.js';

import { errorReply } from '../../../shared/error-reply.js';

@Controller('rooms')
@Roles('MANAGER')
@ApiBearerAuth()
@ApiUnauthorizedResponse(errorReply('Missing or invalid token, or the user is not synced.'))
@ApiForbiddenResponse(errorReply('The caller is not a manager.'))
@ApiServiceUnavailableResponse(errorReply('Firebase signing keys are unreachable.'))
export class RoomManagementController {
  constructor(
    private readonly rooms: RoomService,
    private readonly mapper: RoomResponseMapper,
  ) {}

  @Post()
  @ApiCreatedResponse({ type: RoomDetailsResponse, description: 'The new room, on sale, without photos.' })
  @ApiBadRequestResponse(errorReply('A field is missing, unknown or out of bounds.'))
  @ApiConflictResponse(errorReply('Another room has this number.'))
  async create(
    @Body() request: CreateRoomRequest,
    @CurrentIdentity() caller: CallerIdentity,
  ): Promise<RoomDetailsResponse> {
    return this.mapper.toDetails(await this.rooms.create(request, caller.userId));
  }

  @Patch(':roomId')
  @ApiOkResponse({ type: RoomDetailsResponse, description: 'The room with the changes applied.' })
  @ApiBadRequestResponse(errorReply('The room id is not a UUID, no field is sent, or a field is invalid.'))
  @ApiNotFoundResponse(errorReply('No such room.'))
  @ApiConflictResponse(errorReply('Another room has this number.'))
  @ApiUnprocessableEntityResponse(errorReply('The changes break a room rule.'))
  async update(
    @Param('roomId', ParseUUIDPipe) roomId: string,
    @Body(RequireOneChangePipe) request: UpdateRoomRequest,
    @CurrentIdentity() caller: CallerIdentity,
  ): Promise<RoomDetailsResponse> {
    return this.mapper.toDetails(await this.rooms.update(roomId, request, caller.userId));
  }

  @Post(':roomId/withdraw')
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({ type: RoomDetailsResponse, description: 'The room, off sale; repeating it changes nothing.' })
  @ApiBadRequestResponse(errorReply('The room id is not a UUID.'))
  @ApiNotFoundResponse(errorReply('No such room.'))
  async withdraw(
    @Param('roomId', ParseUUIDPipe) roomId: string,
    @CurrentIdentity() caller: CallerIdentity,
  ): Promise<RoomDetailsResponse> {
    return this.mapper.toDetails(await this.rooms.withdraw(roomId, caller.userId));
  }

  @Post(':roomId/restore')
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({ type: RoomDetailsResponse, description: 'The room, on sale; repeating it changes nothing.' })
  @ApiBadRequestResponse(errorReply('The room id is not a UUID.'))
  @ApiNotFoundResponse(errorReply('No such room.'))
  async restore(
    @Param('roomId', ParseUUIDPipe) roomId: string,
    @CurrentIdentity() caller: CallerIdentity,
  ): Promise<RoomDetailsResponse> {
    return this.mapper.toDetails(await this.rooms.restore(roomId, caller.userId));
  }
}
