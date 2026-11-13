import type { HTMLAttributes } from 'react';

export type PriceProps = HTMLAttributes<HTMLSpanElement> & {
  amountMinor: number;
  isPerNight?: boolean;
};
