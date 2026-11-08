import { parseReturnPath } from '@/features/auth';
import { SIGN_UP_PAGE_METADATA, SignUpPage } from '@/page/sign-up';

export const metadata = SIGN_UP_PAGE_METADATA;

const SignUpRoute = async ({ searchParams }: PageProps<'/sign-up'>) => {
  const { returnTo } = await searchParams;
  return <SignUpPage returnPath={parseReturnPath(returnTo)} />;
};

export default SignUpRoute;
