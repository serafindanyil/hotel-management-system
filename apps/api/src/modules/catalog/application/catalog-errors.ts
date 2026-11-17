import { DomainError } from '../../../shared/domain-error.js';

export class RoomNotBookableError extends DomainError {
  readonly code = 'RULE_VIOLATED';

  constructor() {
    super('The room is not available for booking.');
  }
}

export class ServiceNotBookableError extends DomainError {
  readonly code = 'RULE_VIOLATED';

  constructor(serviceId: string) {
    super(`Service ${serviceId} is not available for booking.`);
  }
}
