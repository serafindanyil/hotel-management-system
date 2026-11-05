import type { IdentityAccount } from '../domain/identity-account.js';
import type { Role } from '../domain/role.js';

import { Injectable, Logger } from '@nestjs/common';

import { Email } from '../domain/email.js';
import { AccountNotFoundError } from '../domain/errors.js';
import { IdentityDirectory } from '../domain/identity-directory.js';
import { RoleChange } from '../domain/role-change.js';
import { RoleChangeLog } from '../domain/role-change-log.js';
import { RoleChangeUndoneError, RoleRestoreFailedError } from './role-change-errors.js';

import { getErrorClass } from '../../../shared/error-class.js';

export interface RoleCommandInput {
  readonly email: string;
  readonly operator: string;
}

export interface RoleCommandResult {
  readonly accountId: string;
  // The role Firebase holds after the command.
  readonly role: Role;
  readonly changed: boolean;
}

interface RoleTransition {
  // Only the revoke command ends the account's sessions.
  readonly endsSessions: boolean;
  apply(account: IdentityAccount): Role;
}

// The steps shared by grant and revoke: find the account, end sessions when revoking, set the
// claim, audit the change, and restore the previous claim if the audit cannot be stored.
@Injectable()
export class ManagerRoleCommand {
  private readonly logger = new Logger(ManagerRoleCommand.name);

  constructor(
    private readonly directory: IdentityDirectory,
    private readonly log: RoleChangeLog,
  ) {}

  async execute(input: RoleCommandInput, transition: RoleTransition): Promise<RoleCommandResult> {
    const email = Email.of(input.email);
    const account = await this.directory.findByEmail(email);
    if (!account) throw new AccountNotFoundError();
    const from = account.role;
    const to = transition.apply(account);
    if (to === from) return { accountId: account.uid, role: from, changed: false };
    const change = RoleChange.record(account.uid, from, to, input.operator);
    await this.writeChange(email, change, transition.endsSessions);
    return { accountId: account.uid, role: (await this.heldRole(email)) ?? to, changed: true };
  }

  // Sessions end before the claim is removed, so a revoke that stops midway leaves a manager who
  // signs in again, and a rerun finishes the change.
  private async writeChange(email: Email, change: RoleChange, endsSessions: boolean): Promise<void> {
    if (endsSessions) await this.directory.revokeSessions(change.accountId);
    await this.setRoleConfirmed(email, change.accountId, change.to);
    try {
      await this.log.append(change);
    } catch (error) {
      this.logger.warn({
        msg: 'role change undone',
        accountId: change.accountId,
        errorClass: getErrorClass(error),
      });
      await this.restore(email, change);
      throw new RoleChangeUndoneError();
    }
    this.logger.log({
      msg: 'role changed',
      accountId: change.accountId,
      from: change.from,
      to: change.to,
      source: 'cli',
    });
  }

  private async restore(email: Email, change: RoleChange): Promise<void> {
    try {
      await this.setRoleConfirmed(email, change.accountId, change.from);
    } catch {
      throw new RoleRestoreFailedError(change.accountId, await this.heldRole(email));
    }
  }

  // A claim write that times out may still have landed, so the role is read back before the write counts as failed.
  private async setRoleConfirmed(email: Email, accountId: string, role: Role): Promise<void> {
    try {
      await this.directory.setRole(accountId, role);
    } catch (error) {
      if ((await this.heldRole(email)) === role) return;
      throw error;
    }
  }

  private async heldRole(email: Email): Promise<Role | null> {
    try {
      return (await this.directory.findByEmail(email))?.role ?? null;
    } catch {
      return null;
    }
  }
}
