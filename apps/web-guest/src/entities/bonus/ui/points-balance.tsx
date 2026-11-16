import type { PointsBalanceProps } from '../types/bonus-props';

import { cn } from '@/shared/lib';

import { BONUS_COPY } from '../config/bonus-copy';

export const PointsBalance = ({ points, className }: PointsBalanceProps) => (
  <section
    aria-label={BONUS_COPY.balanceLabel}
    className={cn('flex items-center bg-primary-300 p-xl', className)}
  >
    <div className="flex items-baseline gap-sm">
      <span className="font-numeral text-numeral-display-mobile font-semibold tabular-nums text-surface-100 lg:text-numeral-display">
        {points}
      </span>
      <span className="font-headline text-headline-sm font-medium text-surface-100">
        {BONUS_COPY.balanceUnit}
      </span>
    </div>
  </section>
);
