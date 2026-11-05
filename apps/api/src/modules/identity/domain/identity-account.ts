import type { Role } from './role.js';

import { EmailNotVerifiedError } from './errors.js';

export interface IdentityAccountSnapshot {
  readonly uid: string;
  readonly emailVerified: boolean;
  readonly role: Role;
}

// A Firebase account as the role commands see it: the role its claim holds, and whether its email is verified.
export class IdentityAccount {
  private constructor(
    readonly uid: string,
    private readonly emailVerified: boolean,
    private currentRole: Role,
  ) {}

  static restore(snapshot: IdentityAccountSnapshot): IdentityAccount {
    return new IdentityAccount(snapshot.uid, snapshot.emailVerified, snapshot.role);
  }

  get role(): Role {
    return this.currentRole;
  }

  // Only a verified email can become a manager, so a stranger who signs up first with the email gains nothing.
  grantManager(): Role {
    if (!this.emailVerified) throw new EmailNotVerifiedError();
    this.currentRole = 'MANAGER';
    return this.currentRole;
  }

  revokeManager(): Role {
    this.currentRole = 'GUEST';
    return this.currentRole;
  }
}
