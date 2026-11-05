import type { Role } from '../domain/role.js';

import { DomainError } from '../../../shared/domain-error.js';

export class RoleChangeUndoneError extends DomainError {
  readonly code = 'INTERNAL_ERROR';

  constructor() {
    super('The role change was undone because its audit record could not be stored.');
  }
}

export class RoleRestoreFailedError extends DomainError {
  readonly code = 'INTERNAL_ERROR';

  constructor(accountId: string, heldRole: Role | null) {
    super(
      `The audit record could not be stored and the previous role could not be restored for account ${accountId}. ` +
        `The role Firebase holds is ${heldRole ?? 'unknown'}. Once Firebase and the database answer, run the opposite command for this account, then the intended one.`,
    );
  }
}
