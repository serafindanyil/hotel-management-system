import type { CallerIdentity } from '../../identity/index.js';

import { Body, Controller, Get, Put } from '@nestjs/common';
import { ApiBadRequestResponse, ApiOkResponse, ApiUnprocessableEntityResponse } from '@nestjs/swagger';

import { CurrentIdentity, ManagerOnly, Public } from '../../identity/index.js';

import { HotelSettingsService } from '../application/hotel-settings.service.js';
import { HotelSettingsResponse } from './hotel-settings.response.js';
import { UpdateSettingsRequest } from './update-settings.request.js';

import { errorReply } from '../../../shared/error-reply.js';

@Controller('settings')
export class SettingsController {
  constructor(private readonly settings: HotelSettingsService) {}

  @Get()
  @ManagerOnly()
  @ApiOkResponse({ type: HotelSettingsResponse })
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
  @ManagerOnly()
  @ApiOkResponse({ type: HotelSettingsResponse, description: 'The stored settings.' })
  @ApiBadRequestResponse(errorReply('A field is missing, unknown or not an integer.'))
  @ApiUnprocessableEntityResponse(errorReply('A value is out of range; the stored values are kept.'))
  save(
    @Body() request: UpdateSettingsRequest,
    @CurrentIdentity() caller: CallerIdentity,
  ): Promise<HotelSettingsResponse> {
    return this.settings.save(request, caller.userId);
  }
}
