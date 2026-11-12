import type { AuthErrorKind } from '../types/auth-error';
import type { ResetLinkStatus } from '../types/new-password';

import { useForm, useStore } from '@tanstack/react-form';
import { confirmPasswordReset } from 'firebase/auth';
import { useState } from 'react';

import { firebaseAuth } from '@/shared/firebase';

import {
  RESET_CONFIRM_ERROR_KINDS,
  RESET_CONFIRM_FALLBACK_KIND,
} from '../config/password-reset-error-kinds';
import { NEW_PASSWORD_SCHEMA } from '../lib/password-reset-schema';
import { resolveErrorKind } from '../lib/resolve-auth-error-kind';
import { useResetLinkCheck } from './use-reset-link-check';

type UseNewPasswordFormOptions = { oobCode: string | null };

const NEW_PASSWORD_DEFAULTS = { password: '', confirmPassword: '' };

const LINK_STATUS_BANNERS: Partial<Record<ResetLinkStatus, AuthErrorKind>> = {
  expired: 'expiredLink',
  unavailable: 'resetUnavailable',
};

export const useNewPasswordForm = ({ oobCode }: UseNewPasswordFormOptions) => {
  const { status: linkStatus, retry: retryCheck } = useResetLinkCheck(oobCode);
  const [saveErrorKind, setSaveErrorKind] = useState<AuthErrorKind | null>(null);
  const [isDone, setIsDone] = useState(false);

  const form = useForm({
    defaultValues: NEW_PASSWORD_DEFAULTS,
    validators: { onBlur: NEW_PASSWORD_SCHEMA, onSubmit: NEW_PASSWORD_SCHEMA },
    onSubmit: async ({ value }) => {
      if (!oobCode) return;
      setSaveErrorKind(null);
      try {
        await confirmPasswordReset(firebaseAuth, oobCode, value.password);
        setIsDone(true);
      } catch (error) {
        setSaveErrorKind(
          resolveErrorKind(error, RESET_CONFIRM_ERROR_KINDS, RESET_CONFIRM_FALLBACK_KIND),
        );
      }
    },
  });
  const isSubmitting = useStore(form.store, (state) => state.isSubmitting);

  const bannerKind = saveErrorKind ?? LINK_STATUS_BANNERS[linkStatus] ?? null;

  return {
    form,
    state: {
      linkStatus,
      bannerKind,
      isDone,
      isBusy: isSubmitting,
      isLocked: linkStatus !== 'ready' || saveErrorKind === 'expiredLink',
    },
    actions: { retryCheck },
  };
};
