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

type UseBookingActionOptions = { bookingId: string; action: BookingAction };

export const useBookingAction = ({ bookingId, action }: UseBookingActionOptions) => {
  const queryClient = useQueryClient();
  const [isOpen, setIsOpen] = useState(false);

  const finish = async (): Promise<void> => {
    await invalidateFrontDeskQueries(queryClient);
    setIsOpen(false);
  };

  const handleSuccess = async (): Promise<void> => {
    notifySuccess(BOOKING_ACTION_COPY[action].done);
    await finish();
  };

  const handleError = async (error: unknown): Promise<void> => {
    const outcome = resolveBookingActionOutcome(error, action);
    if (outcome.kind === 'done') return handleSuccess();
    notifyError(outcome.message);
    if (outcome.kind === 'changed') await finish();
  };

  const mutation = useMutation({
    mutationFn: () => BOOKING_ACTION_CALLS[action]({ bookingId }),
    onSuccess: handleSuccess,
    onError: handleError,
  });

  const handleOpenChange = (open: boolean): void => {
    if (mutation.isPending) return;
    mutation.reset();
    setIsOpen(open);
  };

  const handleConfirm = (): void => {
    mutation.mutate();
  };

  return {
    state: { isOpen, isPending: mutation.isPending },
    actions: { openChange: handleOpenChange, confirm: handleConfirm },
  };
};
