import type { BonusEntry } from '../domain/bonus-entry.js';

export type BonusView = { balance: number; entries: readonly BonusEntry[] };
