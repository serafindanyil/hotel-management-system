import type { FieldError } from './error.response.js';

import { BadRequestException } from '@nestjs/common';

export class ValidationFailedException extends BadRequestException {
  constructor(readonly fieldErrors: FieldError[]) {
    super('The request is invalid.');
  }
}
