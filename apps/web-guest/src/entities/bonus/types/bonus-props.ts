import type { BonusEntry } from './bonus-view';

export type PointsBalanceProps = { points: number; className?: string };

export type PointsHistoryProps = { entries: readonly BonusEntry[] };
