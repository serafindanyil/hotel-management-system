import type { ErrorCode } from '../../shared/error-code.js';

type BookingStatus = 'PENDING' | 'CONFIRMED' | 'CHECKED_IN' | 'CHECKED_OUT' | 'CANCELLED';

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

  // Present on 409 INVALID_BOOKING_STATE only: the status the booking holds.
  currentStatus?: BookingStatus;
}
