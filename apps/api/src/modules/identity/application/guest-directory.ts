import { Injectable } from '@nestjs/common';

import { UserRepository } from '../domain/user-repository.js';

@Injectable()
export class GuestDirectory {
  constructor(private readonly users: UserRepository) {}

  async emailsOf(userIds: readonly string[]): Promise<Map<string, string | null>> {
    if (userIds.length === 0) return new Map();
    return this.users.findEmailsByIds(userIds);
  }
}
