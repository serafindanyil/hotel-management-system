import type { BonusAccount } from './bonus-account.js';
import type { BonusEntry } from './bonus-entry.js';

export abstract class BonusAccountRepository {
  // The guest's account; empty for a guest without credited stays.
  abstract findByGuest(guestId: string): Promise<BonusAccount>;

  // Stores the entry unless the booking already has one; false when it did.
  abstract addEntry(guestId: string, entry: BonusEntry): Promise<boolean>;
}
