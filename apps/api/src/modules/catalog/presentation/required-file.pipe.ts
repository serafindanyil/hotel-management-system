import type { PipeTransform } from '@nestjs/common';

import { Injectable } from '@nestjs/common';

import { ValidationFailedException } from '../../../infrastructure/http/validation-failed.exception.js';

// Replies 400 with a field error when a multipart request carries no file in the field.
@Injectable()
export class RequiredFilePipe<T> implements PipeTransform<T | undefined, T> {
  constructor(private readonly field: string) {}

  transform(file: T | undefined): T {
    if (file === undefined) {
      throw new ValidationFailedException([{ field: this.field, message: 'A file is required.' }]);
    }
    return file;
  }
}
