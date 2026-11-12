'use client';

import type { ReactNode } from 'react';
import type { ManagerGuardProps } from '../types/auth-ui-props';

import { Loader2Icon } from 'lucide-react';

import { SESSION_COPY } from '../config/auth-copy';
import { useManagerGuard } from '../model/use-manager-guard';
import { SyncFailedPanel } from './sync-failed-panel';

const renderGuardFrame = (content: ReactNode) => (
  <main className="flex min-h-svh items-center justify-center p-6">{content}</main>
);

export const ManagerGuard = ({ children }: ManagerGuardProps) => {
  const { state, actions } = useManagerGuard();
  if (state.status === 'signedIn') return children;
  if (state.status === 'syncFailed') {
    return renderGuardFrame(<SyncFailedPanel onRetry={actions.retry} />);
  }
  return renderGuardFrame(
    <div role="status">
      <Loader2Icon aria-hidden className="size-6 animate-spin text-muted-foreground" />
      <span className="sr-only">{SESSION_COPY.loading}</span>
    </div>,
  );
};
