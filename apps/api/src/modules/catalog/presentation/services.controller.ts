import type { CallerIdentity } from '../../identity/index.js';

import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiForbiddenResponse,
  ApiOkResponse,
  ApiServiceUnavailableResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

import { CurrentIdentity, Public } from '../../identity/index.js';

import { AdditionalServiceService } from '../application/additional-service.service.js';
import { toServiceResponse } from './service-response-mapper.js';
import { ServiceListQuery } from './service-list.query.js';
import { ServiceResponse } from './service.response.js';

import { errorReply } from '../../../shared/error-reply.js';

// Open to every caller; a token, when sent, is verified and lets a manager see services off sale.
@Controller('services')
@Public()
@ApiBearerAuth()
export class ServicesController {
  constructor(private readonly services: AdditionalServiceService) {}

  @Get()
  @ApiOkResponse({ type: [ServiceResponse], description: 'Services by type, then name.' })
  @ApiBadRequestResponse(errorReply('includeOffSale is not a boolean.'))
  @ApiUnauthorizedResponse(errorReply('A token was sent but is invalid.'))
  @ApiForbiddenResponse(errorReply('includeOffSale was requested by a caller who is not a manager.'))
  @ApiServiceUnavailableResponse(errorReply('Firebase signing keys are unreachable.'))
  async list(
    @Query() query: ServiceListQuery,
    @CurrentIdentity() caller: CallerIdentity | undefined,
  ): Promise<ServiceResponse[]> {
    const services = await this.services.list(query.includeOffSale, { isManager: caller?.role === 'MANAGER' });
    return services.map(toServiceResponse);
  }
}
