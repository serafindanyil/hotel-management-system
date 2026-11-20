'use client';

import type { BookingActionButtonProps } from '../types/front-desk-ui-props';

import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui';

import { BOOKING_ACTION_COPY, FRONT_DESK_DIALOG_COPY } from '../config/front-desk-copy';
import { buildBookingSummary } from '../lib/build-booking-summary';
import { useBookingAction } from '../model/use-booking-action';

export const BookingActionButton = ({ booking, action }: BookingActionButtonProps) => {
  const { state, actions } = useBookingAction({ bookingId: booking.id, action });
  const copy = BOOKING_ACTION_COPY[action];

  return (
    <>
      <Button variant="outline" size="sm" onClick={() => actions.openChange(true)}>
        {copy.label}
      </Button>
      <Dialog open={state.isOpen} onOpenChange={actions.openChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{copy.title}</DialogTitle>
            <DialogDescription>{copy.describe(buildBookingSummary(booking))}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              disabled={state.isPending}
              onClick={() => actions.openChange(false)}
            >
              {FRONT_DESK_DIALOG_COPY.dismiss}
            </Button>
            <Button disabled={state.isPending} onClick={actions.confirm}>
              {state.isPending ? FRONT_DESK_DIALOG_COPY.working : copy.confirm}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
