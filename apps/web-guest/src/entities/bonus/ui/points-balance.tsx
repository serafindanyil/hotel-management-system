import type { PointsBalanceProps } from '../types/bonus-props';

import { cn, pluralize } from '@/shared/lib';

import { BONUS_COPY } from '../config/bonus-copy';

export const PointsBalance = ({ points, className }: PointsBalanceProps) => (
  <section
    aria-label={BONUS_COPY.balanceLabel}
    className={cn('flex items-center bg-primary-300 p-lg lg:p-xl', className)}
  >
    <div className="flex items-baseline gap-sm">
      <span className="font-numeral text-numeral-hero-mobile tabular-nums text-surface-100 lg:text-numeral-hero">
        {points}
      </span>
      <span className="font-headline text-headline-sm font-medium text-surface-100">
        {pluralize(points, BONUS_COPY.balanceUnitSingular, BONUS_COPY.balanceUnitPlural)}
      </span>
    </div>
  </section>
);
