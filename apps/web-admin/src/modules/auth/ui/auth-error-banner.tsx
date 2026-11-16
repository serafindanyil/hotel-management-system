import type { AuthErrorBannerProps } from '../types/auth-ui-props';

import { Alert, AlertDescription } from '@/shared/ui';

import { AUTH_BANNER_MESSAGES } from '../config/auth-error-messages';

export const AuthErrorBanner = ({ kind }: AuthErrorBannerProps) => (
  <div aria-live="polite" className="mt-2 min-h-10">
    {kind && (
      <Alert variant="destructive">
        <AlertDescription>{AUTH_BANNER_MESSAGES[kind]}</AlertDescription>
      </Alert>
    )}
  </div>
);
