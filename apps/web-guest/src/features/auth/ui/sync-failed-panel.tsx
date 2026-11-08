import type { SyncFailedPanelProps } from '../types/auth-ui-props';

import { Alert, Button } from '@/shared/ui';

import { SESSION_COPY } from '../config/auth-copy';
import { SignOutButton } from './sign-out-button';

export const SyncFailedPanel = ({ onRetry }: SyncFailedPanelProps) => (
  <div className="flex w-full max-w-card flex-col gap-4">
    <Alert variant="error">{SESSION_COPY.syncFailed}</Alert>
    <div className="flex gap-2">
      <Button onClick={onRetry}>{SESSION_COPY.retry}</Button>
      <SignOutButton />
    </div>
  </div>
);
