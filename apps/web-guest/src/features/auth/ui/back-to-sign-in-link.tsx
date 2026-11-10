import { ROUTES } from '@/shared/config';
import { TextLink } from '@/shared/ui';

import { PASSWORD_RESET_COPY } from '../config/auth-copy';

export const BackToSignInLink = () => (
  <TextLink href={ROUTES.signIn} className="self-start">
    <span aria-hidden>{PASSWORD_RESET_COPY.backArrow}</span> {PASSWORD_RESET_COPY.backToSignIn}
  </TextLink>
);
