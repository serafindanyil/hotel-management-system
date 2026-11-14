import type { ErrorStateProps } from '@/shared/types';

import { Alert, AlertDescription } from './alert';
import { Button } from './button';

export const ErrorState = ({ message, retryLabel, onRetry }: ErrorStateProps) => (
  <Alert variant="destructive" className="max-w-md">
    <AlertDescription>{message}</AlertDescription>
    <div className="mt-2">
      <Button variant="outline" onClick={onRetry}>
        {retryLabel}
      </Button>
    </div>
  </Alert>
);
