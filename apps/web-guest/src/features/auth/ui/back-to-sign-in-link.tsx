import type { BackToSignInLinkProps } from '../types/auth-ui-props';

import { ROUTES } from '@/shared/config';
import { Icon, TextLink } from '@/shared/ui';

import { PASSWORD_RESET_COPY } from '../config/auth-copy';

export const BackToSignInLink = ({ href = ROUTES.signIn }: BackToSignInLinkProps) => (
  <TextLink
    href={href}
    className="inline-flex min-h-touch-target items-center gap-xs self-start text-label-md text-primary-300"
  >
    <Icon name="arrowBack" className="size-5" />
    {PASSWORD_RESET_COPY.backToSignIn}
  </TextLink>
);
