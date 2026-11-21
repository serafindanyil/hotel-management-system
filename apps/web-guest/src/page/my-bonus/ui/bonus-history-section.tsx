import type { BonusSectionProps } from '../types/my-bonus-page-types';

import { PointsHistory, PointsHistoryEmpty, PointsHistorySkeleton } from '@/entities/bonus';

export const BonusHistorySection = ({ state }: BonusSectionProps) => {
  if (state.isPending) return <PointsHistorySkeleton />;
  if (state.history.length === 0) return <PointsHistoryEmpty />;

  return <PointsHistory entries={state.history} />;
};
