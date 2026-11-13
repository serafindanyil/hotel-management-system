import type { PipeTransform } from '@nestjs/common';

import { Injectable } from '@nestjs/common';
import { PartialType } from '@nestjs/swagger';

import { CreateServiceRequest } from './create-service.request.js';

import { ValidationFailedException } from '../../../infrastructure/http/validation-failed.exception.js';

// Every field is optional; the pipe below refuses a body with none.
export class UpdateServiceRequest extends PartialType(CreateServiceRequest) {}

// Runs after the validation pipe, so the body holds only the known fields it was sent.
@Injectable()
export class RequireOneServiceChangePipe implements PipeTransform<UpdateServiceRequest, UpdateServiceRequest> {
  transform(request: UpdateServiceRequest): UpdateServiceRequest {
    if (Object.values(request).every((value) => value === undefined)) {
      throw new ValidationFailedException([{ field: 'body', message: 'Send at least one field to change.' }]);
    }
    return request;
  }
}
