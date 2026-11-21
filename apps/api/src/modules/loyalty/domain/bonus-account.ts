import type { BonusPolicy } from './bonus-policy.js';
import type { StayDates } from './bonus-entry.js';

import { BonusEntry } from './bonus-entry.js';

// A guest's bonus points: one entry per credited stay.
export class BonusAccount {
  private constructor(private credited: BonusEntry[]) {}

  // Rebuilds a stored account from its entries, newest credit first.
  static restore(entries: BonusEntry[]): BonusAccount {
    return new BonusAccount(entries);
  }

  // The entries, newest credit first.
  get entries(): readonly BonusEntry[] {
    return this.credited;
  }

  balance(): number {
    return this.credited.reduce((sum, entry) => sum + entry.points, 0);
  }

  // Credits a stay once; returns null when it earns no point or the booking was already credited.
  credit(
    bookingId: string,
    stay: StayDates,
    totalMinor: number,
    policy: BonusPolicy,
    now: Date,
  ): BonusEntry | null {
    if (this.credited.some((entry) => entry.bookingId === bookingId)) return null;
    const points = policy.pointsFor(totalMinor);
    if (points <= 0) return null;
    const entry = new BonusEntry(bookingId, stay.checkIn, stay.checkOut, points, now);
    this.credited = [entry, ...this.credited];
    return entry;
  }
}
