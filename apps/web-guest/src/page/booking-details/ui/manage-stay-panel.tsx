import { Button } from '@/shared/ui';

import { BOOKING_DETAILS_PAGE_COPY as COPY } from '../config/booking-details-page-copy';

export const ManageStayPanel = () => (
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
  </aside>
);
