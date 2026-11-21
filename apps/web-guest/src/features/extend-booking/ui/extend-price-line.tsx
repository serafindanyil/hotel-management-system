import type { PriceLineProps } from '../types/extend-booking';

import { Skeleton } from '@/shared/ui';

import { EXTEND_BOOKING_COPY as COPY } from '../config/extend-booking-copy';

const LINE_CLASS = 'flex h-6 items-center gap-xs text-body-md text-neutral-400';
const SKELETON_CLASS = 'h-4 w-24';

export const ExtendPriceLine = ({ label, value, isLoading }: PriceLineProps) => (
  <p className={LINE_CLASS}>
    <span className="text-neutral-300">{label}</span>{' '}
    {isLoading ? <Skeleton className={SKELETON_CLASS} /> : <span>{value ?? COPY.noValue}</span>}
  </p>
);
