import type { CreateBookingRequest, QuoteResponse } from '@/shared/types';

import type { BookingOutcome, FailureResolution } from '../types/booking-panel-view';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { invalidateBookingViews } from '@/entities/booking';
import { useSession } from '@/entities/user';
import { ROUTES } from '@/shared/config';
import { bookingsCreate } from '@/shared/types';

import { PENDING_SESSION_STATUS, SIGNED_IN_STATUS } from '../config/booking-panel-config';
import { buildBookingRequest } from '../lib/build-booking-request';
import { resolveFailureOutcome } from '../lib/resolve-failure-outcome';

type UseBookingSubmitOptions = {
  quote: QuoteResponse | null;
  choiceKey: string;
  signInHref: string;
  refetchQuote: () => Promise<QuoteResponse | undefined>;
};

type SubmitVariables = { quote: QuoteResponse; request: CreateBookingRequest; choiceKey: string };

type StoredOutcome = { choiceKey: string; outcome: BookingOutcome };

export const useBookingSubmit = ({
  quote,
  choiceKey,
  signInHref,
  refetchQuote,
}: UseBookingSubmitOptions) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { status } = useSession();
  const [stored, setStored] = useState<StoredOutcome | null>(null);

  const applyResolution = (resolution: FailureResolution, submittedKey: string): void => {
    if (resolution.kind === 'signIn') {
      router.push(signInHref);
      return;
    }
    setStored({ choiceKey: submittedKey, outcome: resolution });
  };

  const mutation = useMutation({
    mutationFn: ({ request }: SubmitVariables) => bookingsCreate({ body: request }),
    onSuccess: (booking) => {
      invalidateBookingViews(queryClient);
      router.push(ROUTES.accountBookingDetails(booking.id));
    },
    onError: async (error, variables) => {
      const { quote: submittedQuote, request } = variables;
      const resolution = await resolveFailureOutcome({
        error,
        quote: submittedQuote,
        request,
        refetchQuote,
      });
      applyResolution(resolution, variables.choiceKey);
    },
  });

  const isSubmitting = mutation.isPending || mutation.isSuccess;
  const isSessionPending = status === PENDING_SESSION_STATUS;

  const submitBooking = (): void => {
    const request = quote ? buildBookingRequest(quote) : null;
    if (!quote || !request) return;
    setStored(null);
    mutation.mutate({ quote, request, choiceKey });
  };

  const handleBookNow = (): void => {
    if (isSubmitting || isSessionPending) return;
    if (status !== SIGNED_IN_STATUS) {
      router.push(signInHref);
      return;
    }
    submitBooking();
  };

  return {
    state: {
      isSubmitting,
      isSessionPending,
      outcome: stored?.choiceKey === choiceKey ? stored.outcome : null,
    },
    actions: { handleBookNow },
  };
};
