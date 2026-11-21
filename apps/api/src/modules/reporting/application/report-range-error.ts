import { DomainError } from '../../../shared/domain-error.js';

export class ReportRangeError extends DomainError {
  readonly code = 'RULE_VIOLATED';

  constructor(message: string) {
    super(message);
  }
}
