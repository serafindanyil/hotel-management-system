import type { BookingPanelShellProps } from '../types/booking-panel-props';

import { BOOKING_PANEL_COPY, BOOKING_PANEL_ID } from '../config/booking-panel-copy';

export const BookingPanelShell = ({ children }: BookingPanelShellProps) => (
  <section
    id={BOOKING_PANEL_ID}
    aria-label={BOOKING_PANEL_COPY.panelLabel}
    className="flex flex-col gap-lg border border-neutral-100 bg-surface-100 p-lg"
  >
    {children}
  </section>
);
