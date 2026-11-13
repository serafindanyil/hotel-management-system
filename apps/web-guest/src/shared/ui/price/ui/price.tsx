import type { PriceProps } from '../types/price-props';

import { formatMoney } from '@/shared/lib';

import { PRICE_COPY } from '../config/price-copy';

export const Price = ({ amountMinor, isPerNight = false, ...props }: PriceProps) => (
  <span {...props}>
    {formatMoney(amountMinor)}
    {isPerNight && PRICE_COPY.perNight}
  </span>
);
