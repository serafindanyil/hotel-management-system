import type { AuthFormProps } from '../types/auth-ui-props';

import { ROUTES } from '@/shared/config';
import { TextLink } from '@/shared/ui';

import { SIGN_IN_COPY } from '../config/auth-copy';
import { buildPathWithReturn } from '../lib/return-path';
import { AuthLinkPrompt } from './auth-link-prompt';
import { CredentialsForm } from './credentials-form';

export const SignInForm = ({ returnPath }: AuthFormProps) => (
  <CredentialsForm
    variant="signIn"
    returnPath={returnPath}
    passwordSlot={<TextLink href={ROUTES.forgotPassword} className="self-start font-medium text-primary-300">
        {SIGN_IN_COPY.forgotPassword}
      </TextLink>}
  >
    <AuthLinkPrompt
      prompt={SIGN_IN_COPY.signUpPrompt}
      label={SIGN_IN_COPY.signUpLink}
      href={buildPathWithReturn(ROUTES.signUp, returnPath)}
    />
  </CredentialsForm>
);
