import type { AuthErrorKind } from '../types/auth-error';
import type { ResetLinkStatus } from '../types/new-password';

import { verifyPasswordResetCode } from 'firebase/auth';
import { useEffect, useState } from 'react';

import { firebaseAuth } from '@/shared/firebase';

import {
  RESET_CONFIRM_ERROR_KINDS,
  RESET_CONFIRM_FALLBACK_KIND,
} from '../config/password-reset-error-kinds';
import { resolveErrorKind } from '../lib/resolve-auth-error-kind';

const resolveLinkStatus = (error: unknown): ResetLinkStatus => {
  const kind: AuthErrorKind = resolveErrorKind(
    error,
    RESET_CONFIRM_ERROR_KINDS,
    RESET_CONFIRM_FALLBACK_KIND,
  );
  return kind === 'expiredLink' ? 'expired' : 'unavailable';
};

export const useResetLinkCheck = (oobCode: string | null) => {
  const [checkedStatus, setCheckedStatus] = useState<ResetLinkStatus>('checking');
  const [attempt, setAttempt] = useState(0);

  const retry = (): void => {
    setCheckedStatus('checking');
    setAttempt((count) => count + 1);
  };

  useEffect(() => {
    if (!oobCode) return;
    let isCurrent = true;
    const updateStatus = (status: ResetLinkStatus): void => {
      if (isCurrent) setCheckedStatus(status);
    };
    verifyPasswordResetCode(firebaseAuth, oobCode).then(
      () => updateStatus('ready'),
      (error: unknown) => updateStatus(resolveLinkStatus(error)),
    );
    return () => {
      isCurrent = false;
    };
  }, [oobCode, attempt]);

  return { status: oobCode ? checkedStatus : 'expired', retry };
};
