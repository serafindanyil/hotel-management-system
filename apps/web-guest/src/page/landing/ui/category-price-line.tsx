import type { ReactNode } from 'react';

import type { PriceLineProps } from '../types/landing-page-types';

import { Price, Skeleton } from '@/shared/ui';

import { LANDING_PAGE_COPY as COPY } from '../config/landing-page-copy';

const BADGE_CLASS =
  'absolute top-md right-md z-10 rounded-sm px-sm py-xs text-label-sm text-surface-100 tabular-nums lg:top-4 lg:right-4';

export const CategoryPriceLine = ({ state, amountMinor }: PriceLineProps): ReactNode => {
  if (state === 'loading') return <Skeleton className="absolute top-md right-md z-10 h-6 w-28" />;
  if (state === 'comingSoon')
    return <p className={`${BADGE_CLASS} bg-neutral-300`}>{COPY.comingSoon}</p>;
  if (state === 'error' || amountMinor === undefined) return null;
  return (
    <p className={`${BADGE_CLASS} bg-error-500`}>
      {`${COPY.fromPrice} `}
      <Price amountMinor={amountMinor} isPerNight />
    </p>
  );
};
