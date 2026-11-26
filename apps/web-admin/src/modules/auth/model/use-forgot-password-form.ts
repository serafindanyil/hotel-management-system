import type { ResetRequestErrorKind } from '../types/auth-error';

import { useForm, useStore } from '@tanstack/react-form';
import { sendPasswordResetEmail } from 'firebase/auth';
import { useState } from 'react';

import { ROUTES } from '@/shared/config';
import { firebaseAuth } from '@/shared/firebase';
import { useSchemaValid } from '@/shared/lib';

import { FORGOT_PASSWORD_SCHEMA } from '../lib/forgot-password-schema';
import { isNoAccountError } from '../lib/is-no-account-error';
import { resolveResetRequestErrorKind } from '../lib/resolve-reset-request-error-kind';
import { useRedirectWhenSignedIn } from './use-redirect-when-signed-in';

const FORGOT_PASSWORD_DEFAULTS = { email: '' };

const requestResetEmail = async (email: string): Promise<ResetRequestErrorKind | null> => {
  try {
    await sendPasswordResetEmail(firebaseAuth, email, {
      url: `${window.location.origin}${ROUTES.signIn}`,
    });
    return null;
  } catch (error) {
    if (isNoAccountError(error)) return null;
    return resolveResetRequestErrorKind(error);
  }
};

export const useForgotPasswordForm = () => {
  const [isSent, setIsSent] = useState(false);
  const [errorKind, setErrorKind] = useState<ResetRequestErrorKind | null>(null);
  useRedirectWhenSignedIn();

  const form = useForm({
    defaultValues: FORGOT_PASSWORD_DEFAULTS,
    validators: {
      onChange: FORGOT_PASSWORD_SCHEMA,
      onBlur: FORGOT_PASSWORD_SCHEMA,
      onSubmit: FORGOT_PASSWORD_SCHEMA,
    },
    onSubmit: async ({ value }) => {
      const kind = await requestResetEmail(value.email.trim());
      setErrorKind(kind);
      setIsSent(kind === null);
    },
  });
  const isBusy = useStore(form.store, (state) => state.isSubmitting);
  const isSchemaValid = useSchemaValid(form.store, FORGOT_PASSWORD_SCHEMA);

  return {
    form,
    state: { isSent, bannerKind: errorKind, isBusy, isSubmitDisabled: isBusy || !isSchemaValid },
  };
};
