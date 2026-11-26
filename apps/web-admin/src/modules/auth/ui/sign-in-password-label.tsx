import Link from 'next/link';

import type { SignInPasswordLabelProps } from '../types/auth-ui-props';

import { ROUTES } from '@/shared/config';
import { FieldLabel } from '@/shared/ui';

import { SIGN_IN_FORM_COPY } from '../config/auth-copy';

export const SignInPasswordLabel = ({ htmlFor }: SignInPasswordLabelProps) => (
  <div className="flex items-center justify-between gap-2">
    <FieldLabel htmlFor={htmlFor} required>
      {SIGN_IN_FORM_COPY.passwordLabel}
    </FieldLabel>
    <Link href={ROUTES.forgotPassword} className="text-sm underline-offset-4 hover:underline">
      {SIGN_IN_FORM_COPY.forgotPassword}
    </Link>
  </div>
);
