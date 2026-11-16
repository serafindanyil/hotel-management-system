import type { BonusEntry } from '../types/bonus-view';

export const sumBonusPoints = (entries: readonly BonusEntry[]): number =>
  entries.reduce((total, entry) => total + entry.points, 0);
