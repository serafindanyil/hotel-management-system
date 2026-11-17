import type { AuthBannerKind, SignInErrorKind } from '../types/auth-error';

import { useForm, useStore } from '@tanstack/react-form';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useState } from 'react';

import { firebaseAuth } from '@/shared/firebase';
import { useSchemaValid } from '@/shared/lib';

import { resolveSignInErrorKind } from '../lib/resolve-sign-in-error-kind';
import { SIGN_IN_SCHEMA } from '../lib/sign-in-schema';
import { sessionActions } from './session-store';
import { useRedirectWhenSignedIn } from './use-redirect-when-signed-in';
import { useSession } from './use-session';

const SIGN_IN_DEFAULTS = { email: '', password: '' };

export const useSignInForm = () => {
  const [errorKind, setErrorKind] = useState<SignInErrorKind | null>(null);
  const { status, notice } = useSession();
  useRedirectWhenSignedIn();

  const form = useForm({
    defaultValues: SIGN_IN_DEFAULTS,
    validators: { onChange: SIGN_IN_SCHEMA, onBlur: SIGN_IN_SCHEMA, onSubmit: SIGN_IN_SCHEMA },
    onSubmit: async ({ value, formApi }) => {
      setErrorKind(null);
      sessionActions.clearNotice();
      try {
        await signInWithEmailAndPassword(firebaseAuth, value.email.trim(), value.password);
      } catch (error) {
        const kind = resolveSignInErrorKind(error);
        setErrorKind(kind);
        if (kind === 'wrongCredentials') formApi.setFieldValue('password', '');
      }
    },
  });
  const isSubmitting = useStore(form.store, (state) => state.isSubmitting);
  const isSchemaValid = useSchemaValid(form.store, SIGN_IN_SCHEMA);
  const hasSubmitted = useStore(form.store, (state) => state.submissionAttempts > 0);
  const bannerKind: AuthBannerKind | null = errorKind ?? notice;

  const isBusy = isSubmitting || (hasSubmitted && status === 'pending');

  return {
    form,
    state: { bannerKind, isBusy, isSubmitDisabled: isBusy || !isSchemaValid },
  };
};
