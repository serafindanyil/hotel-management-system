import type { ManageStayPanelProps } from '../types/booking-details-page-props';

import { CancelBookingButton } from '@/features/cancel-booking';
import { Icon } from '@/shared/ui';

import { BOOKING_DETAILS_PAGE_COPY as COPY } from '../config/booking-details-page-copy';
import { buildBookingSignInHref } from '../lib/build-booking-sign-in-href';
import { buildFreeCancellationNote } from '../lib/build-free-cancellation-note';

export const ManageStayPanel = ({ booking, canCancel, extendAction }: ManageStayPanelProps) => (
  <aside
    aria-label={COPY.manageHeading}
    className="flex flex-col gap-md border border-neutral-100 bg-surface-100 p-lg lg:sticky lg:top-24"
  >
    <h2 className="text-title-md font-medium text-neutral-400">{COPY.manageHeading}</h2>
    {extendAction}
    {canCancel && (
      <CancelBookingButton
        booking={booking}
        signInHref={buildBookingSignInHref(booking.id)}
      />
    )}
    {canCancel && booking.freeCancellationUntil && (
      <p className="flex items-start gap-xs text-body-sm text-neutral-300">
        <Icon name="info" className="mt-0.5 size-icon-sm shrink-0" />
        <span>{buildFreeCancellationNote(booking.freeCancellationUntil)}</span>
      </p>
    )}
  </aside>
);
