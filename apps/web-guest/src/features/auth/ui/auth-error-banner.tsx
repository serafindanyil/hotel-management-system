import type { AuthErrorBannerProps } from '../types/auth-ui-props';

import { Alert, TextLink } from '@/shared/ui';

import { AUTH_ERROR_MESSAGES } from '../config/auth-error-messages';

export const AuthErrorBanner = ({ kind }: AuthErrorBannerProps) => {
  const { message, link } = kind ? AUTH_ERROR_MESSAGES[kind] : {};

  return (
    <div className="min-h-form-alert">
      {message && (
        <Alert variant="error">
          {message}{' '}
          {link && (
            <TextLink href={link.href} className="text-body-sm">
              {link.label}
            </TextLink>
          )}
        </Alert>
      )}
    </div>
  );
};
