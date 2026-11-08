import type { AuthFormProps } from '../types/auth-ui-props';

import { ROUTES } from '@/shared/config';

import { SIGN_UP_COPY } from '../config/auth-copy';
import { buildPathWithReturn } from '../lib/return-path';
import { AuthLinkPrompt } from './auth-link-prompt';
import { CredentialsForm } from './credentials-form';

export const SignUpForm = ({ returnPath }: AuthFormProps) => (
  <CredentialsForm variant="signUp" returnPath={returnPath}>
    <AuthLinkPrompt
      prompt={SIGN_UP_COPY.signInPrompt}
      label={SIGN_UP_COPY.signInLink}
      href={buildPathWithReturn(ROUTES.signIn, returnPath)}
    />
  </CredentialsForm>
);
