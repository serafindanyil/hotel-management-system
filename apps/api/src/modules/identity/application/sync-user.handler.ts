import type { VerifiedIdentity } from '../domain/verified-identity.js';
import type { UserView } from './user-view.js';

import { Injectable } from '@nestjs/common';

import { EmailTakenError } from '../domain/errors.js';
import { User } from '../domain/user.js';
import { UserRepository } from '../domain/user-repository.js';
import { toUserView } from './user-view.js';

@Injectable()
export class SyncUserHandler {
  constructor(private readonly users: UserRepository) {}

  async execute(identity: VerifiedIdentity): Promise<UserView> {
    const user = await this.syncRecord(identity);
    return toUserView(user, identity.role);
  }

  private async syncRecord(identity: VerifiedIdentity): Promise<User> {
    const existing = await this.users.findByFirebaseUid(identity.firebaseUid);
    return existing ? this.updateRecord(existing, identity) : this.registerRecord(identity);
  }

  // A parallel first sync of the same person can store the record between our read and our insert;
  // the insert then fails on the email. When that record exists, it is this person's: sync it instead.
  private async registerRecord(identity: VerifiedIdentity): Promise<User> {
    try {
      return await this.users.save(User.register(identity));
    } catch (error) {
      if (!(error instanceof EmailTakenError)) throw error;
      const stored = await this.users.findByFirebaseUid(identity.firebaseUid);
      if (!stored) throw error;
      return this.updateRecord(stored, identity);
    }
  }

  private async updateRecord(existing: User, identity: VerifiedIdentity): Promise<User> {
    if (!existing.syncFrom(identity)) return existing;
    return this.users.save(existing);
  }
}
