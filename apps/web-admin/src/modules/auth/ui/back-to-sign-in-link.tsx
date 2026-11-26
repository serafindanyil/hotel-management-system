import Link from 'next/link';

import { ROUTES } from '@/shared/config';

import { FORGOT_PASSWORD_COPY } from '../config/auth-copy';

export const BackToSignInLink = () => (
  <Link href={ROUTES.signIn} className="text-center text-sm underline-offset-4 hover:underline">
    {FORGOT_PASSWORD_COPY.backToSignIn}
  </Link>
);
