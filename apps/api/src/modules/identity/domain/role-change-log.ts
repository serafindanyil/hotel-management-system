import type { RoleChange } from './role-change.js';

export abstract class RoleChangeLog {
  // Stores the audit record. Rejects when the record cannot be stored.
  abstract append(change: RoleChange): Promise<void>;
}
