import { parseResetCode } from '@/features/auth';
import { RESET_PASSWORD_PAGE_METADATA, ResetPasswordPage } from '@/page/reset-password';

export const metadata = RESET_PASSWORD_PAGE_METADATA;

const ResetPasswordRoute = async ({ searchParams }: PageProps<'/reset-password'>) => {
  const { mode, oobCode } = await searchParams;
  return <ResetPasswordPage oobCode={parseResetCode(mode, oobCode)} />;
};

export default ResetPasswordRoute;
