'use client';

import type { ExtendStayButtonProps } from '../types/extend-booking';

import { Button } from '@/shared/ui';

import { EXTEND_BOOKING_COPY as COPY } from '../config/extend-booking-copy';
import { useExtendBooking } from '../model/use-extend-booking';
import { ExtendStayDialog } from './extend-stay-dialog';

export const ExtendStayButton = ({ booking, signInHref }: ExtendStayButtonProps) => {
  const { state, actions } = useExtendBooking({ booking, signInHref });

  return (
    <>
      <Button type="button" isFullWidth onClick={actions.handleOpen}>
        {COPY.trigger}
      </Button>
      <ExtendStayDialog currentCheckOut={booking.checkOut} state={state} actions={actions} />
    </>
  );
};
