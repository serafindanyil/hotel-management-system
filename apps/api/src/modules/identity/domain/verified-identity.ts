import type { Email } from './email.js';
import type { Role } from './role.js';

export interface VerifiedIdentity {
  readonly firebaseUid: string;
  readonly email: Email;
  readonly emailVerified: boolean;
  readonly displayName: string | null;
  readonly role: Role;
}

// What another context reads about the caller; userId is null until the first sync.
export interface CallerIdentity {
  readonly firebaseUid: string;
  readonly role: Role;
  readonly userId: string | null;
}

export type AuthenticatedCaller = VerifiedIdentity & CallerIdentity;
