import type { PipeTransform } from '@nestjs/common';

import { Injectable } from '@nestjs/common';
import { PartialType } from '@nestjs/swagger';

import { CreateRoomRequest } from './create-room.request.js';

import { ValidationFailedException } from '../../../infrastructure/http/validation-failed.exception.js';

// Every field is optional; the pipe below refuses a body with none.
export class UpdateRoomRequest extends PartialType(CreateRoomRequest) {}

// Runs after the validation pipe, so the body holds only the known fields it was sent.
@Injectable()
export class RequireOneChangePipe implements PipeTransform<UpdateRoomRequest, UpdateRoomRequest> {
  transform(request: UpdateRoomRequest): UpdateRoomRequest {
    if (Object.values(request).every((value) => value === undefined)) {
      throw new ValidationFailedException([{ field: 'body', message: 'Send at least one field to change.' }]);
    }
    return request;
  }
}
