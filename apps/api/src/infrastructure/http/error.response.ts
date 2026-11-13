import type { ErrorCode } from '../../shared/error-code.js';

// The Swagger CLI plugin documents these fields from their types (see nest-cli.json).
export class FieldError {
  // The dotted path of the field in the request.
  field: string;

  message: string;
}

export class ErrorResponse {
  code: ErrorCode;

  message: string;

  // Present on 400 VALIDATION_FAILED only.
  fieldErrors?: FieldError[];
}
