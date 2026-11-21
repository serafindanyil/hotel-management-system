import type { User as UserRecord } from '../../../generated/prisma/client.js';
import type { UserRepository } from '../domain/user-repository.js';

import { Injectable } from '@nestjs/common';

import { Email } from '../domain/email.js';
import { EmailTakenError } from '../domain/errors.js';
import { User } from '../domain/user.js';

import { PrismaService } from '../../../infrastructure/prisma/prisma.service.js';

import { Prisma } from '../../../generated/prisma/client.js';

const UNIQUE_VIOLATION = 'P2002';

const toDomain = (record: UserRecord): User =>
  User.restore({
    id: record.id,
    firebaseUid: record.firebaseUid,
    email: record.email === null ? null : Email.of(record.email),
    displayName: record.displayName,
  });

// The repository maps any unique violation to EmailTakenError. A concurrent first insert can raise
// it on the email or on the firebaseUid; the sync handler tells a parallel first sync of the same
// person apart by re-reading the record.
const isUniqueViolation = (error: unknown): boolean =>
  error instanceof Prisma.PrismaClientKnownRequestError && error.code === UNIQUE_VIOLATION;

@Injectable()
export class PrismaUserRepository implements UserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByFirebaseUid(firebaseUid: string): Promise<User | null> {
    const record = await this.prisma.user.findUnique({ where: { firebaseUid } });
    return record ? toDomain(record) : null;
  }

  async save(user: User): Promise<User> {
    const email = user.email?.value ?? null;
    try {
      const record = await this.prisma.user.upsert({
        where: { firebaseUid: user.firebaseUid },
        create: { id: user.id, firebaseUid: user.firebaseUid, email, displayName: user.displayName },
        // A user without a name never overwrites a name a parallel first sync stored.
        update: user.displayName === null ? { email } : { email, displayName: user.displayName },
      });
      return toDomain(record);
    } catch (error) {
      throw isUniqueViolation(error) ? new EmailTakenError() : error;
    }
  }

  async findEmailsByIds(userIds: readonly string[]): Promise<Map<string, string | null>> {
    const records = await this.prisma.user.findMany({
      where: { id: { in: [...userIds] } },
      select: { id: true, email: true },
    });
    return new Map(records.map((record) => [record.id, record.email]));
  }
}
