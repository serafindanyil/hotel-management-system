import type { AuthErrorKind } from '../types/auth-error';

import { useForm, useStore } from '@tanstack/react-form';
import { sendPasswordResetEmail } from 'firebase/auth';
import { useState } from 'react';

import { ROUTES } from '@/shared/config';
import { firebaseAuth } from '@/shared/firebase';

import {
  RESET_REQUEST_ERROR_KINDS,
  RESET_REQUEST_FALLBACK_KIND,
} from '../config/password-reset-error-kinds';
import { isNoAccountError } from '../lib/is-no-account-error';
import { PASSWORD_RESET_REQUEST_SCHEMA } from '../lib/password-reset-schema';
import { resolveErrorKind } from '../lib/resolve-auth-error-kind';
import { useRedirectWhenSignedIn } from './use-redirect-when-signed-in';
import { useResendCountdown } from './use-resend-countdown';

type UsePasswordResetRequestFormOptions = { initialEmail: string };

const requestResetEmail = async (email: string): Promise<AuthErrorKind | null> => {
  try {
    await sendPasswordResetEmail(firebaseAuth, email);
    return null;
  } catch (error) {
    if (isNoAccountError(error)) return null;
    return resolveErrorKind(error, RESET_REQUEST_ERROR_KINDS, RESET_REQUEST_FALLBACK_KIND);
  }
};

export const usePasswordResetRequestForm = ({ initialEmail }: UsePasswordResetRequestFormOptions) => {
  useRedirectWhenSignedIn(ROUTES.account);
  const [sentEmail, setSentEmail] = useState<string | null>(null);
  const [errorKind, setErrorKind] = useState<AuthErrorKind | null>(null);
  const [isResending, setIsResending] = useState(false);
  const { secondsLeft, restart } = useResendCountdown();

  const sendEmail = async (email: string): Promise<void> => {
    const kind = await requestResetEmail(email);
    setErrorKind(kind);
    if (kind) return;
    setSentEmail(email);
    restart();
  };

  const form = useForm({
    defaultValues: { email: initialEmail },
    validators: { onBlur: PASSWORD_RESET_REQUEST_SCHEMA, onSubmit: PASSWORD_RESET_REQUEST_SCHEMA },
    onSubmit: ({ value }) => sendEmail(value.email.trim()),
  });
  const isSubmitting = useStore(form.store, (state) => state.isSubmitting);

  const resend = async (): Promise<void> => {
    if (!sentEmail) return;
    setIsResending(true);
    await sendEmail(sentEmail);
    setIsResending(false);
  };

  return {
    form,
    state: { sentEmail, bannerKind: errorKind, isBusy: isSubmitting, isResending, secondsLeft },
    actions: { resend },
  };
};
