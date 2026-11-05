import type { RoleCommandInput, RoleCommandResult } from './manager-role-command.js';

import { Injectable } from '@nestjs/common';

import { ManagerRoleCommand } from './manager-role-command.js';

@Injectable()
export class GrantManagerHandler {
  constructor(private readonly roles: ManagerRoleCommand) {}

  execute(input: RoleCommandInput): Promise<RoleCommandResult> {
    return this.roles.execute(input, {
      endsSessions: false,
      apply: (account) => account.grantManager(),
    });
  }
}
