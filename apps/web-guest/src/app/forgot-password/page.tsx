import { parseInitialEmail } from '@/features/auth';
import { FORGOT_PASSWORD_PAGE_METADATA, ForgotPasswordPage } from '@/page/forgot-password';

export const metadata = FORGOT_PASSWORD_PAGE_METADATA;

const ForgotPasswordRoute = async ({ searchParams }: PageProps<'/forgot-password'>) => {
  const { email } = await searchParams;
  return <ForgotPasswordPage initialEmail={parseInitialEmail(email)} />;
};

export default ForgotPasswordRoute;
