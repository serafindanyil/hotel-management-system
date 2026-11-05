import type { Role } from './role.js';

import { randomUUID } from 'node:crypto';

import { InvalidRoleChangeError } from './errors.js';

// One audited role change. It names the account by its Firebase uid and never holds an email address.
export class RoleChange {
  private constructor(
    readonly id: string,
    readonly accountId: string,
    readonly from: Role,
    readonly to: Role,
    readonly operator: string,
    readonly changedAt: Date,
  ) {}

  static record(accountId: string, from: Role, to: Role, operator: string): RoleChange {
    const name = operator.trim();
    if (from === to || name === '') throw new InvalidRoleChangeError();
    return new RoleChange(randomUUID(), accountId, from, to, name, new Date());
  }
}
