import type { SyncFailedPanelProps } from '../types/auth-ui-props';

import { Alert, AlertDescription, AlertTitle, Button } from '@/shared/ui';

import { SESSION_COPY } from '../config/auth-copy';
import { SignOutButton } from './sign-out-button';

export const SyncFailedPanel = ({ onRetry }: SyncFailedPanelProps) => (
  <div className="grid w-full max-w-sm gap-4">
    <Alert variant="destructive">
      <AlertTitle>{SESSION_COPY.syncFailedTitle}</AlertTitle>
      <AlertDescription>{SESSION_COPY.syncFailed}</AlertDescription>
    </Alert>
    <div className="flex gap-2">
      <Button onClick={onRetry}>{SESSION_COPY.retry}</Button>
      <SignOutButton />
    </div>
  </div>
);
