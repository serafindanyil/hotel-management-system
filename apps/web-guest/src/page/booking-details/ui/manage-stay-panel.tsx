import type { ManageStayPanelProps } from '../types/booking-details-page-props';

import { BOOKING_COPY } from '@/entities/booking';

import { formatDayMonthTime } from '@/shared/lib';
import { Button, Icon } from '@/shared/ui';

import { BOOKING_DETAILS_PAGE_COPY as COPY } from '../config/booking-details-page-copy';

export const ManageStayPanel = ({ freeCancellationUntil }: ManageStayPanelProps) => (
  <aside
    aria-label={COPY.manageHeading}
    className="flex flex-col gap-md border border-neutral-100 bg-surface-100 p-lg lg:sticky lg:top-24"
  >
    <h2 className="text-title-md font-medium text-neutral-400">{COPY.manageHeading}</h2>
    <Button type="button" isFullWidth>
      {COPY.extendStay}
    </Button>
    <Button
      type="button"
      variant="secondary"
      isFullWidth
      className="border border-error-500 text-error-500 disabled:text-neutral-300 lg:hover:bg-error-100/40"
    >
      {COPY.cancelBooking}
    </Button>
    {freeCancellationUntil && (
      <p className="flex items-start gap-xs text-body-sm text-neutral-300">
        <Icon name="info" className="mt-0.5 size-icon-sm shrink-0" />
        <span>{`${BOOKING_COPY.freeCancellationPrefix} ${formatDayMonthTime(freeCancellationUntil)}.`}</span>
      </p>
    )}
  </aside>
);
