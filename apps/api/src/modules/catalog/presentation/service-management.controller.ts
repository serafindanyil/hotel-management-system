import type { CallerIdentity } from '../../identity/index.js';

import { Body, Controller, HttpCode, HttpStatus, Param, ParseUUIDPipe, Patch, Post } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiServiceUnavailableResponse,
  ApiUnauthorizedResponse,
  ApiUnprocessableEntityResponse,
} from '@nestjs/swagger';

import { CurrentIdentity, Roles } from '../../identity/index.js';

import { AdditionalServiceService } from '../application/additional-service.service.js';
import { CreateServiceRequest } from './create-service.request.js';
import { toServiceResponse } from './service-response-mapper.js';
import { ServiceResponse } from './service.response.js';
import { RequireOneServiceChangePipe, UpdateServiceRequest } from './update-service.request.js';

import { errorReply } from '../../../shared/error-reply.js';

@Controller('services')
@Roles('MANAGER')
@ApiBearerAuth()
@ApiUnauthorizedResponse(errorReply('Missing or invalid token, or the user is not synced.'))
@ApiForbiddenResponse(errorReply('The caller is not a manager.'))
@ApiServiceUnavailableResponse(errorReply('Firebase signing keys are unreachable.'))
export class ServiceManagementController {
  constructor(private readonly services: AdditionalServiceService) {}

  @Post()
  @ApiCreatedResponse({ type: ServiceResponse, description: 'The new service, on sale.' })
  @ApiBadRequestResponse(errorReply('A field is missing, unknown or out of bounds.'))
  async create(
    @Body() request: CreateServiceRequest,
    @CurrentIdentity() caller: CallerIdentity,
  ): Promise<ServiceResponse> {
    return toServiceResponse(await this.services.create(request, caller.userId));
  }

  @Patch(':serviceId')
  @ApiOkResponse({ type: ServiceResponse, description: 'The service with the changes applied.' })
  @ApiBadRequestResponse(errorReply('The service id is not a UUID, no field is sent, or a field is invalid.'))
  @ApiNotFoundResponse(errorReply('No such service.'))
  @ApiUnprocessableEntityResponse(errorReply('The changes break a service rule.'))
  async update(
    @Param('serviceId', ParseUUIDPipe) serviceId: string,
    @Body(RequireOneServiceChangePipe) request: UpdateServiceRequest,
    @CurrentIdentity() caller: CallerIdentity,
  ): Promise<ServiceResponse> {
    return toServiceResponse(await this.services.update(serviceId, request, caller.userId));
  }

  @Post(':serviceId/withdraw')
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({ type: ServiceResponse, description: 'The service, off sale; repeating it changes nothing.' })
  @ApiBadRequestResponse(errorReply('The service id is not a UUID.'))
  @ApiNotFoundResponse(errorReply('No such service.'))
  async withdraw(
    @Param('serviceId', ParseUUIDPipe) serviceId: string,
    @CurrentIdentity() caller: CallerIdentity,
  ): Promise<ServiceResponse> {
    return toServiceResponse(await this.services.withdraw(serviceId, caller.userId));
  }

  @Post(':serviceId/restore')
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({ type: ServiceResponse, description: 'The service, on sale; repeating it changes nothing.' })
  @ApiBadRequestResponse(errorReply('The service id is not a UUID.'))
  @ApiNotFoundResponse(errorReply('No such service.'))
  async restore(
    @Param('serviceId', ParseUUIDPipe) serviceId: string,
    @CurrentIdentity() caller: CallerIdentity,
  ): Promise<ServiceResponse> {
    return toServiceResponse(await this.services.restore(serviceId, caller.userId));
  }
}
