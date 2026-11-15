import type { AuthErrorKind } from '../types/auth-error';
import type { CredentialsFormValues, CredentialsFormVariant } from '../types/credentials';

import { useForm, useStore } from '@tanstack/react-form';
import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

import { sessionActions, useSession } from '@/entities/user';

import { resolveAuthErrorKind } from '../lib/resolve-auth-error-kind';
import { CREDENTIALS_FORM_VARIANTS } from './credentials-form-variants';
import { useRedirectWhenSignedIn } from './use-redirect-when-signed-in';

type UseCredentialsFormOptions = { variant: CredentialsFormVariant; returnPath: string };

const CREDENTIALS_DEFAULTS: CredentialsFormValues = { name: '', email: '', password: '' };

const resolveBannerKind = (
  errorKind: AuthErrorKind | null,
  hasEmailTakenNotice: boolean,
): AuthErrorKind | null => errorKind ?? (hasEmailTakenNotice ? 'emailTaken' : null);

export const useCredentialsForm = ({ variant, returnPath }: UseCredentialsFormOptions) => {
  const settings = CREDENTIALS_FORM_VARIANTS[variant];
  const [errorKind, setErrorKind] = useState<AuthErrorKind | null>(null);
  const { status, notice } = useSession();
  const queryClient = useQueryClient();
  useRedirectWhenSignedIn(returnPath);

  const form = useForm({
    defaultValues: CREDENTIALS_DEFAULTS,
    validators: { onBlur: settings.schema, onSubmit: settings.schema },
    onSubmit: async ({ value, formApi }) => {
      setErrorKind(null);
      sessionActions.clearNotice();
      try {
        await settings.submitCredentials(
          { ...value, name: value.name?.trim(), email: value.email.trim() },
          queryClient,
        );
      } catch (error) {
        const kind = resolveAuthErrorKind(error);
        setErrorKind(kind);
        if (kind === 'wrongCredentials') formApi.setFieldValue('password', '');
      }
    },
  });
  const isSubmitting = useStore(form.store, (state) => state.isSubmitting);
  const hasSubmitted = useStore(form.store, (state) => state.submissionAttempts > 0);

  return {
    form,
    state: {
      settings,
      bannerKind: resolveBannerKind(errorKind, notice === 'emailTaken'),
      isBusy: isSubmitting || (hasSubmitted && status === 'pending'),
    },
  };
};
