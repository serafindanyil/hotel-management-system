'use client';

import type { CancelBookingButtonProps } from '../types/cancel-booking';

import { Button } from '@/shared/ui';

import { CANCEL_BOOKING_COPY as COPY } from '../config/cancel-booking-copy';
import { buildCancelSummary } from '../lib/build-cancel-summary';
import { useCancelBooking } from '../model/use-cancel-booking';
import { CancelBookingDialog } from './cancel-booking-dialog';

export const CancelBookingButton = ({ booking, signInHref }: CancelBookingButtonProps) => {
  const { state, actions } = useCancelBooking({ bookingId: booking.id, signInHref });

  return (
    <>
      <Button type="button" variant="destructive" isFullWidth onClick={actions.handleOpen}>
        {COPY.trigger}
      </Button>
      <CancelBookingDialog
        summary={buildCancelSummary(booking)}
        isOpen={state.isOpen}
        isPending={state.isPending}
        notice={state.notice}
        onClose={actions.handleClose}
        onConfirm={actions.handleConfirm}
      />
    </>
  );
};
