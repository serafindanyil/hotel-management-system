import type { Auth, UserRecord } from 'firebase-admin/auth';
import type { Email } from '../domain/email.js';
import type { IdentityDirectory } from '../domain/identity-directory.js';

import { Inject, Injectable } from '@nestjs/common';

import { IdentityAccount } from '../domain/identity-account.js';
import { Role } from '../domain/role.js';
import { FIREBASE_AUTH } from './firebase-admin.provider.js';
import { withFirebaseDeadline } from './firebase-deadline.js';
import { ROLE_CLAIM, withRoleClaim } from './firebase-role-claim.js';

import { UpstreamUnavailableError } from '../../../shared/upstream-unavailable-error.js';

const USER_NOT_FOUND = 'auth/user-not-found';

// Codes firebase-admin raises when Google cannot be reached or answers with an internal failure.
const UNREACHABLE_CODES = new Set(['app/network-error', 'app/network-timeout', 'auth/internal-error']);

// A blocked OAuth token endpoint reaches the caller as app/invalid-credential, which a bad key also
// raises; only the message tells them apart. A network failure reads "failed, reason:" after the
// token URL. Checked against firebase-admin 14.5.1; recheck it when upgrading the package.
const TOKEN_FETCH_FAILURE = 'failed to fetch a valid Google OAuth2 access token';
const NETWORK_FAILURE_REASON = 'failed, reason:';

const codeOf = (error: unknown): string | undefined => {
  const code = (error as { code?: unknown } | null)?.code;
  return typeof code === 'string' ? code : undefined;
};

const isUnreachable = (error: unknown): boolean => {
  const code = codeOf(error);
  if (code !== undefined && UNREACHABLE_CODES.has(code)) return true;
  return (
    code === 'app/invalid-credential' &&
    error instanceof Error &&
    error.message.includes(TOKEN_FETCH_FAILURE) &&
    error.message.includes(NETWORK_FAILURE_REASON)
  );
};

@Injectable()
export class FirebaseIdentityDirectory implements IdentityDirectory {
  constructor(@Inject(FIREBASE_AUTH) private readonly auth: Auth) {}

  async findByEmail(email: Email): Promise<IdentityAccount | null> {
    let record: UserRecord;
    try {
      record = await this.run(this.auth.getUserByEmail(email.value));
    } catch (error) {
      if (codeOf(error) === USER_NOT_FOUND) return null;
      throw error;
    }
    return IdentityAccount.restore({
      uid: record.uid,
      emailVerified: record.emailVerified,
      role: Role.fromClaim(record.customClaims?.[ROLE_CLAIM]),
    });
  }

  async setRole(accountId: string, role: Role): Promise<void> {
    const record = await this.run(this.auth.getUser(accountId));
    await this.run(this.auth.setCustomUserClaims(accountId, withRoleClaim(record.customClaims, role)));
  }

  async revokeSessions(accountId: string): Promise<void> {
    await this.run(this.auth.revokeRefreshTokens(accountId));
  }

  private async run<T>(call: Promise<T>): Promise<T> {
    try {
      return await withFirebaseDeadline(call);
    } catch (error) {
      throw isUnreachable(error) ? new UpstreamUnavailableError() : error;
    }
  }
}
