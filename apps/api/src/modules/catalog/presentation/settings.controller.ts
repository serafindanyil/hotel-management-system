import type { CallerIdentity } from '../../identity/index.js';

import { Body, Controller, Get, Put } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiForbiddenResponse,
  ApiOkResponse,
  ApiServiceUnavailableResponse,
  ApiUnauthorizedResponse,
  ApiUnprocessableEntityResponse,
} from '@nestjs/swagger';

import { CurrentIdentity, Public, Roles } from '../../identity/index.js';

import { HotelSettingsService } from '../application/hotel-settings.service.js';
import { HotelSettingsResponse } from './hotel-settings.response.js';
import { UpdateSettingsRequest } from './update-settings.request.js';

import { errorReply } from '../../../shared/error-reply.js';

@Controller('settings')
export class SettingsController {
  constructor(private readonly settings: HotelSettingsService) {}

  @Get()
  @Roles('MANAGER')
  @ApiBearerAuth()
  @ApiOkResponse({ type: HotelSettingsResponse })
  @ApiUnauthorizedResponse(errorReply('Missing or invalid token, or the user is not synced.'))
  @ApiForbiddenResponse(errorReply('The caller is not a manager.'))
  @ApiServiceUnavailableResponse(errorReply('Firebase signing keys are unreachable.'))
  read(): Promise<HotelSettingsResponse> {
    return this.settings.read();
  }

  // Open to every caller: the guest site shows these values in its footer.
  @Get('public')
  @Public()
  @ApiOkResponse({ type: HotelSettingsResponse })
  readPublic(): Promise<HotelSettingsResponse> {
    return this.settings.read();
  }

  @Put()
  @Roles('MANAGER')
  @ApiBearerAuth()
  @ApiOkResponse({ type: HotelSettingsResponse, description: 'The stored settings.' })
  @ApiBadRequestResponse(errorReply('A field is missing, unknown or not an integer.'))
  @ApiUnauthorizedResponse(errorReply('Missing or invalid token, or the user is not synced.'))
  @ApiForbiddenResponse(errorReply('The caller is not a manager.'))
  @ApiUnprocessableEntityResponse(errorReply('A value is out of range; the stored values are kept.'))
  @ApiServiceUnavailableResponse(errorReply('Firebase signing keys are unreachable.'))
  save(
    @Body() request: UpdateSettingsRequest,
    @CurrentIdentity() caller: CallerIdentity,
  ): Promise<HotelSettingsResponse> {
    return this.settings.save(request, caller.userId);
  }
}
