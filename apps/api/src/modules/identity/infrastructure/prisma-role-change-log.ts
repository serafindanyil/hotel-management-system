import type { RoleChangeLog } from '../domain/role-change-log.js';
import type { RoleChange } from '../domain/role-change.js';

import { Injectable } from '@nestjs/common';

import { PrismaService } from '../../../infrastructure/prisma/prisma.service.js';

@Injectable()
export class PrismaRoleChangeLog implements RoleChangeLog {
  constructor(private readonly prisma: PrismaService) {}

  async append(change: RoleChange): Promise<void> {
    await this.prisma.roleChange.create({
      data: {
        id: change.id,
        accountId: change.accountId,
        fromRole: change.from,
        toRole: change.to,
        operator: change.operator,
        changedAt: change.changedAt,
      },
    });
  }
}
