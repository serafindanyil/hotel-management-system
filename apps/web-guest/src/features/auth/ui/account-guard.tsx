'use client';

import type { ReactNode } from 'react';
import type { AccountGuardProps } from '../types/auth-ui-props';

import { Spinner } from '@/shared/ui';

import { SESSION_COPY } from '../config/auth-copy';
import { useAccountGuard } from '../model/use-account-guard';
import { SyncFailedPanel } from './sync-failed-panel';

const renderGuardFrame = (content: ReactNode) => (
  <main className="flex min-h-screen items-center justify-center px-4">{content}</main>
);

export const AccountGuard = ({ children }: AccountGuardProps) => {
  const { state, actions } = useAccountGuard();
  if (state.status === 'signedIn') return children;
  if (state.status === 'syncFailed') {
    return renderGuardFrame(<SyncFailedPanel onRetry={actions.retry} />);
  }
  return renderGuardFrame(
    <div role="status">
      <Spinner className="size-8 text-primary-300" />
      <span className="sr-only">{SESSION_COPY.loading}</span>
    </div>,
  );
};
