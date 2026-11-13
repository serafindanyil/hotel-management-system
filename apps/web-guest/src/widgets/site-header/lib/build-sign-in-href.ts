import { buildPathWithReturn } from '@/features/auth';
import { ROUTES } from '@/shared/config';

const NO_RETURN_PATHS: readonly string[] = [
  ROUTES.signIn,
  ROUTES.signUp,
  ROUTES.forgotPassword,
  ROUTES.resetPassword,
];

export const buildSignInHref = (pathname: string): string =>
  NO_RETURN_PATHS.includes(pathname) ? ROUTES.signIn : buildPathWithReturn(ROUTES.signIn, pathname);
