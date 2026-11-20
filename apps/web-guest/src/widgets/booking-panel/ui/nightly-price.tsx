import type { NightlyPriceProps } from '../types/booking-panel-props';

import { Price } from '@/shared/ui';

import { BOOKING_PANEL_COPY } from '../config/booking-panel-copy';

export const NightlyPrice = ({ nightlyPriceMinor }: NightlyPriceProps) => (
  <p className="flex items-baseline gap-xs border-b border-neutral-100 pb-md font-price text-price-lg font-medium tabular-nums text-neutral-400">
    <Price amountMinor={nightlyPriceMinor} />
    <span className="font-body text-body-md font-normal text-neutral-300">
      {BOOKING_PANEL_COPY.perNight}
    </span>
  </p>
);
