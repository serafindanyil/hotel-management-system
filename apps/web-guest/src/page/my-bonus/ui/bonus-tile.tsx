import type { BonusSectionProps } from '../types/my-bonus-page-types';

import { PointsBalance, PointsBalanceSkeleton } from '@/entities/bonus';

export const BonusTile = ({ state }: BonusSectionProps) => {
  if (state.isPending) return <PointsBalanceSkeleton className="h-full" />;

  return <PointsBalance points={state.balancePoints} className="h-full" />;
};
