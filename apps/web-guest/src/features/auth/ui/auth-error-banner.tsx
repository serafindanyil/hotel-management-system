import type { AuthErrorBannerProps } from '../types/auth-ui-props';

import { Alert, TextLink } from '@/shared/ui';

import { AUTH_ERROR_MESSAGES } from '../config/auth-error-messages';

export const AuthErrorBanner = ({ kind }: AuthErrorBannerProps) => {
  if (!kind) return null;
  const { message, link } = AUTH_ERROR_MESSAGES[kind];

  return (
    <Alert variant="error">
      {message}{' '}
      {link && (
        <TextLink href={link.href} className="text-body-sm">
          {link.label}
        </TextLink>
      )}
    </Alert>
  );
};
