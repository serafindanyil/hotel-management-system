import { DomainError } from '../../../shared/domain-error.js';

export class BookingNotFoundError extends DomainError {
  readonly code = 'NOT_FOUND';

  constructor() {
    super('The booking does not exist.');
  }
}
