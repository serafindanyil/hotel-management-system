import type { BookingAction } from '../types/front-desk-types';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

import { notifyError, notifySuccess } from '@/shared/lib';
import { bookingsCancel, bookingsCheckIn, bookingsCheckOut, bookingsConfirm } from '@/shared/types';

import { BOOKING_ACTION_COPY } from '../config/front-desk-copy';
import { resolveBookingActionOutcome } from '../lib/resolve-booking-action-outcome';
import { invalidateFrontDeskQueries } from './front-desk-queries';

const BOOKING_ACTION_CALLS = {
  confirm: bookingsConfirm,
  cancel: bookingsCancel,
  checkIn: bookingsCheckIn,
  checkOut: bookingsCheckOut,
} as const satisfies Record<BookingAction, unknown>;

export const useBookingAction = (bookingId: string) => {
  const queryClient = useQueryClient();
  const [openAction, setOpenAction] = useState<BookingAction | null>(null);

  const finish = async (): Promise<void> => {
    await invalidateFrontDeskQueries(queryClient);
    setOpenAction(null);
  };

  const handleSuccess = async (action: BookingAction): Promise<void> => {
    notifySuccess(BOOKING_ACTION_COPY[action].done);
    await finish();
  };

  const handleError = async (error: unknown, action: BookingAction): Promise<void> => {
    const outcome = resolveBookingActionOutcome(error, action);
    if (outcome.kind === 'done') return handleSuccess(action);
    notifyError(outcome.message);
    if (outcome.kind === 'changed') await finish();
  };

  const mutation = useMutation({
    mutationFn: (action: BookingAction) => BOOKING_ACTION_CALLS[action]({ bookingId }),
    onSuccess: (_result, action) => handleSuccess(action),
    onError: handleError,
  });

  const handleOpenChange = (action: BookingAction, open: boolean): void => {
    if (mutation.isPending) return;
    mutation.reset();
    setOpenAction(open ? action : null);
  };

  const handleConfirm = (action: BookingAction): void => {
    mutation.mutate(action);
  };

  return {
    state: { openAction, isPending: mutation.isPending },
    actions: { openChange: handleOpenChange, confirm: handleConfirm },
  };
};
