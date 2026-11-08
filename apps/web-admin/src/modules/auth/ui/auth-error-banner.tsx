import type { AuthErrorBannerProps } from '../types/auth-ui-props';

import { Alert, AlertDescription } from '@/shared/ui';

import { AUTH_BANNER_MESSAGES } from '../config/auth-error-messages';

export const AuthErrorBanner = ({ kind }: AuthErrorBannerProps) => {
  if (!kind) return null;

  return (
    <Alert variant="destructive">
      <AlertDescription>{AUTH_BANNER_MESSAGES[kind]}</AlertDescription>
    </Alert>
  );
};
