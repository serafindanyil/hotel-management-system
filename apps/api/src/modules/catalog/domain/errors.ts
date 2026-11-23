import { DomainError } from '../../../shared/domain-error.js';

export class SettingsOutOfRangeError extends DomainError {
  readonly code = 'RULE_VIOLATED';

  constructor(field: string, min: number, max: number) {
    super(`${field} must be a whole number from ${min} to ${max}.`);
  }
}

export class RoomNotFoundError extends DomainError {
  readonly code = 'NOT_FOUND';

  constructor() {
    super('The room does not exist.');
  }
}

export class RoomNumberTakenError extends DomainError {
  readonly code = 'CONFLICT';

  constructor() {
    super('Another room already has this number.');
  }
}

export class RoomRuleError extends DomainError {
  readonly code = 'RULE_VIOLATED';

  constructor(message: string) {
    super(message);
  }
}

export class RoomPhotoNotFoundError extends DomainError {
  readonly code = 'NOT_FOUND';

  constructor() {
    super('The room has no such photo.');
  }
}

export class PhotoRuleError extends DomainError {
  readonly code = 'RULE_VIOLATED';

  constructor(message: string) {
    super(message);
  }
}

export class PhotosChangedError extends DomainError {
  readonly code = 'CONFLICT';

  constructor() {
    super('The room\'s photos changed. Reload the room and try again.');
  }
}

export class StorageUnavailableError extends DomainError {
  readonly code = 'UPSTREAM_UNAVAILABLE';

  constructor() {
    super('The photo storage is unavailable. Please try again.');
  }
}

export class ServiceNotFoundError extends DomainError {
  readonly code = 'NOT_FOUND';

  constructor() {
    super('The service does not exist.');
  }
}

export class ServiceRuleError extends DomainError {
  readonly code = 'RULE_VIOLATED';

  constructor(message: string) {
    super(message);
  }
}
