import type { BookingGuestsProps } from '../types/booking-panel-props';

import { NumberStepper } from '@/shared/ui';

import { MIN_GUESTS } from '../config/booking-panel-config';
import { BOOKING_PANEL_COPY } from '../config/booking-panel-copy';

const STEP_LABELS = {
  decrease: BOOKING_PANEL_COPY.guestsDecrease,
  increase: BOOKING_PANEL_COPY.guestsIncrease,
};

export const BookingGuests = ({ guests, capacity, onChange }: BookingGuestsProps) => (
  <div className="flex items-center justify-between gap-sm">
    <span className="text-label-md text-neutral-400">{BOOKING_PANEL_COPY.guestsLabel}</span>
    <NumberStepper
      label={BOOKING_PANEL_COPY.guestsLabel}
      stepLabels={STEP_LABELS}
      value={guests}
      min={MIN_GUESTS}
      max={capacity}
      onChange={onChange}
    />
  </div>
);
