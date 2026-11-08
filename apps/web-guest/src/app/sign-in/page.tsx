import { parseReturnPath } from '@/features/auth';
import { SIGN_IN_PAGE_METADATA, SignInPage } from '@/page/sign-in';

export const metadata = SIGN_IN_PAGE_METADATA;

const SignInRoute = async ({ searchParams }: PageProps<'/sign-in'>) => {
  const { returnTo } = await searchParams;
  return <SignInPage returnPath={parseReturnPath(returnTo)} />;
};

export default SignInRoute;
