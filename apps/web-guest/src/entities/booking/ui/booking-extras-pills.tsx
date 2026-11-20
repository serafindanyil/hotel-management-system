import type { BookingExtrasPillsProps } from '../types/booking-props';

import { cn } from '@/shared/lib';
import { Icon } from '@/shared/ui';

import { BOOKING_CHARGE_ICONS } from '../config/booking-charge-icons';
import { BOOKING_COPY } from '../config/booking-copy';

const PILL_CLASS =
  'inline-flex items-center gap-xs rounded-full border border-neutral-200/40 bg-surface-100 px-2.5 py-px text-label-sm text-neutral-300';

export const BookingExtrasPills = ({ charges, className }: BookingExtrasPillsProps) => (
  <ul className={cn('flex flex-wrap items-center gap-sm border-t border-neutral-100 pt-md', className)}>
    {charges.length === 0 && (
      <li className={PILL_CLASS}>
        <Icon name="circleMinus" className="size-4 text-neutral-300" />
        {BOOKING_COPY.noExtras}
      </li>
    )}
    {charges.map(({ id, kind, label }) => (
      <li key={id} className={PILL_CLASS}>
        <Icon name={BOOKING_CHARGE_ICONS[kind]} className="size-4 text-primary-300" />
        {label}
      </li>
    ))}
  </ul>
);
