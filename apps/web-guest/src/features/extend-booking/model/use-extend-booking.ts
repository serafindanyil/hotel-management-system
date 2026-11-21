import type {
  BlockingExtendFailure,
  ExtendBookingTarget,
  ExtendDialogActions,
  ExtendDialogState,
  ExtendFailure,
  ExtendNotice,
} from '../types/extend-booking';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { invalidateBookingViews } from '@/entities/booking';
import { bookingsExtend } from '@/shared/types';
import { showToast } from '@/shared/ui';

import { EXTENSION_QUOTE_OPERATION } from '../config/extend-booking-config';
import { EXTEND_BOOKING_COPY as COPY } from '../config/extend-booking-copy';
import { buildDayRules } from '../lib/build-day-rules';
import { buildExtendRange } from '../lib/build-extend-range';
import { buildExtendedMessage } from '../lib/build-extended-message';
import { isBlockingFailure } from '../lib/is-blocking-failure';
import { isExtendRangeEmpty } from '../lib/is-extend-range-empty';
import { resolveExtendFailure } from '../lib/resolve-extend-failure';
import { toExtendNotice } from '../lib/to-extend-notice';
import { useExtendMonth } from './use-extend-month';
import { useExtensionQuote } from './use-extension-quote';
import { useHandleQuoteError } from './use-handle-quote-error';

type UseExtendBookingOptions = { booking: ExtendBookingTarget; signInHref: string };

export const useExtendBooking = ({ booking, signInHref }: UseExtendBookingOptions) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const range = buildExtendRange(booking);
  const month = useExtendMonth(range);
  const [isOpen, setIsOpen] = useState(false);
  const [pickedDate, setPickedDate] = useState('');
  const [sendNotice, setSendNotice] = useState<ExtendNotice | null>(null);

  const reset = (): void => {
    setIsOpen(false);
    setPickedDate('');
    setSendNotice(null);
    queryClient.removeQueries({ queryKey: [EXTENSION_QUOTE_OPERATION] });
  };

  const runBlockingFailure = ({ kind }: BlockingExtendFailure): void => {
    if (kind === 'signIn') {
      router.push(signInHref);
      return;
    }
    reset();
    showToast(COPY.closedNow);
  };

  const handleFailure = (failure: ExtendFailure): void => {
    if (failure.kind !== 'signIn') invalidateBookingViews(queryClient);
    if (isBlockingFailure(failure)) runBlockingFailure(failure);
  };

  const handleSendError = (error: unknown): void => {
    const failure = resolveExtendFailure(error);
    handleFailure(failure);
    if (!isBlockingFailure(failure)) setSendNotice(toExtendNotice(failure));
  };

  const quote = useExtensionQuote({ booking, pickedDate, isEnabled: isOpen });
  useHandleQuoteError({
    error: quote.error,
    onError: (error) => handleFailure(resolveExtendFailure(error)),
  });

  const mutation = useMutation({
    mutationFn: (newCheckOut: string) =>
      bookingsExtend({ bookingId: booking.id, body: { newCheckOut } }),
    onSuccess: (_updated, newCheckOut) => {
      invalidateBookingViews(queryClient);
      reset();
      showToast(buildExtendedMessage(newCheckOut));
    },
    onError: handleSendError,
  });

  const quoteNotice = quote.error ? toExtendNotice(resolveExtendFailure(quote.error)) : null;
  const notice = sendNotice ?? quoteNotice;

  const handleOpen = (): void => {
    reset();
    month.resetMonth();
    setIsOpen(true);
  };

  const handleDayPick = (iso: string): void => {
    if (mutation.isPending) return;
    setSendNotice(null);
    setPickedDate(iso);
    if (iso === pickedDate && quote.isError) quote.retry();
  };

  const handleConfirm = (): void => {
    if (!quote.summary || mutation.isPending) return;
    setSendNotice(null);
    mutation.mutate(pickedDate);
  };

  const state: ExtendDialogState = {
    isOpen,
    isLimitReached: isExtendRangeEmpty(range),
    isPending: mutation.isPending,
    isQuoting: quote.isQuoting,
    canConfirm: quote.summary !== null && (notice === null || notice.canRetry),
    pickedDate,
    viewedMonth: month.viewedMonth,
    monthLimits: month.monthLimits,
    dayRules: buildDayRules(range, pickedDate),
    isPreviousDisabled: month.isPreviousDisabled,
    isNextDisabled: month.isNextDisabled,
    summary: quote.summary,
    notice,
  };
  const actions: ExtendDialogActions = {
    handleOpen,
    handleClose: reset,
    handleConfirm,
    handleDayPick,
    handleMonthShift: month.handleMonthShift,
  };

  return { state, actions };
};
