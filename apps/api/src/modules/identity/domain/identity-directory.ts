import type { Email } from './email.js';
import type { IdentityAccount } from './identity-account.js';
import type { Role } from './role.js';

// Holds the Firebase accounts the role commands change. Rejects with UpstreamUnavailableError when Firebase does not answer in time.
export abstract class IdentityDirectory {
  // Resolves to null when no account holds the email.
  abstract findByEmail(email: Email): Promise<IdentityAccount | null>;

  abstract setRole(accountId: string, role: Role): Promise<void>;

  // Ends every session of the account by revoking its refresh tokens.
  abstract revokeSessions(accountId: string): Promise<void>;
}
