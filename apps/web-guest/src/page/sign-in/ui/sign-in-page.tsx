import type { SignInPageProps } from '../types/sign-in-page-props';

import { SignInForm } from '@/features/auth';
import { CenteredCard } from '@/shared/ui';

import { SIGN_IN_PAGE_COPY } from '../config/sign-in-page-copy';

export const SignInPage = ({ returnPath }: SignInPageProps) => (
  <CenteredCard title={SIGN_IN_PAGE_COPY.title} photoSrc={SIGN_IN_PAGE_COPY.photoSrc}>
    <SignInForm returnPath={returnPath} />
  </CenteredCard>
);
