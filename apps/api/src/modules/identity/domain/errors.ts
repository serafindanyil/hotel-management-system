import { DomainError } from '../../../shared/domain-error.js';

export class InvalidEmailError extends DomainError {
  readonly code = 'VALIDATION_FAILED';

  constructor() {
    super('The email address is invalid.');
  }
}

export class InvalidTokenError extends DomainError {
  readonly code = 'UNAUTHENTICATED';

  constructor() {
    super('Sign in to continue.');
  }
}

export class EmailTakenError extends DomainError {
  readonly code = 'CONFLICT';

  constructor() {
    super('This email belongs to another account.');
  }
}

export class AccountNotFoundError extends DomainError {
  readonly code = 'NOT_FOUND';

  constructor() {
    super('No account holds this email. The person must sign up on web-guest first.');
  }
}

export class EmailNotVerifiedError extends DomainError {
  readonly code = 'RULE_VIOLATED';

  constructor() {
    super('The email is not verified. Mark it verified in the Firebase console, then run the command again.');
  }
}

export class InvalidRoleChangeError extends DomainError {
  readonly code = 'RULE_VIOLATED';

  constructor() {
    super('A role change needs a different role and a named operator.');
  }
}
