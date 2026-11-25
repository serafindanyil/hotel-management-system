import { RESET_PASSWORD_PAGE_METADATA, ResetPasswordPage } from '@/page/reset-password';

import { parseResetCode, resolveSignInHref } from '@/features/auth';

import { getAdminAppOrigin } from '@/shared/config';

export const metadata = RESET_PASSWORD_PAGE_METADATA;

const ResetPasswordRoute = async ({ searchParams }: PageProps<'/reset-password'>) => {
  const { mode, oobCode, continueUrl } = await searchParams;
  return (
    <ResetPasswordPage
      oobCode={parseResetCode(mode, oobCode)}
      signInHref={resolveSignInHref(continueUrl, getAdminAppOrigin())}
    />
  );
};

export default ResetPasswordRoute;
