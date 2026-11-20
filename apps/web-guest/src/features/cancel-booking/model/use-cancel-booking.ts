import type { CancelFailure, CancelNotice } from '../types/cancel-booking';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { invalidateBookingViews } from '@/entities/booking';
import { bookingsCancel } from '@/shared/types';

import { resolveCancelFailure } from '../lib/resolve-cancel-failure';

type UseCancelBookingOptions = { bookingId: string; signInHref: string };

export const useCancelBooking = ({ bookingId, signInHref }: UseCancelBookingOptions) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isOpen, setIsOpen] = useState(false);
  const [notice, setNotice] = useState<CancelNotice | null>(null);

  const refreshBooking = (): void => invalidateBookingViews(queryClient);

  const finishCancellation = (): void => {
    refreshBooking();
    setIsOpen(false);
  };

  const applyFailure = (failure: CancelFailure): void => {
    if (failure.kind === 'alreadyCancelled') return finishCancellation();
    if (failure.kind === 'signIn') return router.push(signInHref);
    if (failure.kind === 'refused') refreshBooking();
    setNotice({ message: failure.message, canRetry: failure.kind === 'retry' });
  };

  const mutation = useMutation({
    mutationFn: () => bookingsCancel({ bookingId }),
    onSuccess: finishCancellation,
    onError: (error) => applyFailure(resolveCancelFailure(error)),
  });

  const handleOpen = (): void => {
    setNotice(null);
    setIsOpen(true);
  };

  const handleClose = (): void => {
    setIsOpen(false);
    setNotice(null);
  };

  const handleConfirm = (): void => {
    if (mutation.isPending) return;
    setNotice(null);
    mutation.mutate();
  };

  return {
    state: { isOpen, isPending: mutation.isPending, notice },
    actions: { handleOpen, handleClose, handleConfirm },
  };
};
