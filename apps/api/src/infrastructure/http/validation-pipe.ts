import type { ValidationError } from '@nestjs/common';
import type { FieldError } from './error.response.js';

import { ValidationPipe } from '@nestjs/common';

import { ValidationFailedException } from './validation-failed.exception.js';

const joinPath = (parent: string, property: string): string =>
  parent ? `${parent}.${property}` : property;

// One entry per field: the first failed rule's message, with nested fields as dotted paths.
const collectFieldErrors = (errors: ValidationError[], parent = ''): FieldError[] =>
  errors.flatMap((error) => {
    const field = joinPath(parent, error.property);
    const [message] = Object.values(error.constraints ?? {});
    const own: FieldError[] = message === undefined ? [] : [{ field, message }];
    return [...own, ...collectFieldErrors(error.children ?? [], field)];
  });

export const createValidationPipe = (): ValidationPipe =>
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
    exceptionFactory: (errors) => new ValidationFailedException(collectFieldErrors(errors)),
  });
