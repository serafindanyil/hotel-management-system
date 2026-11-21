import type { ExtendPriceLinesProps } from '../types/extend-booking';

import { formatMoney } from '@/shared/lib';

import { EXTEND_BOOKING_COPY as COPY } from '../config/extend-booking-copy';
import { formatDifference } from '../lib/format-difference';
import { ExtendPriceLine } from './extend-price-line';

export const ExtendPriceLines = ({ summary, isLoading }: ExtendPriceLinesProps) => (
  <div aria-live="polite" className="flex flex-col gap-xs">
    <ExtendPriceLine
      label={COPY.addedNights}
      value={summary ? String(summary.addedNights) : null}
      isLoading={isLoading}
    />
    <ExtendPriceLine
      label={COPY.newTotal}
      value={summary ? formatMoney(summary.newTotalMinor) : null}
      isLoading={isLoading}
    />
    <ExtendPriceLine
      label={COPY.difference}
      value={summary ? formatDifference(summary.differenceMinor) : null}
      isLoading={isLoading}
    />
  </div>
);
