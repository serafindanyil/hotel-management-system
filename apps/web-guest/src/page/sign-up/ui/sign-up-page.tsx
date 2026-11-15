import type { SignUpPageProps } from '../types/sign-up-page-props';

import { SignUpForm } from '@/features/auth';
import { CenteredCard } from '@/shared/ui';

import { SIGN_UP_PAGE_COPY } from '../config/sign-up-page-copy';

export const SignUpPage = ({ returnPath }: SignUpPageProps) => (
  <CenteredCard title={SIGN_UP_PAGE_COPY.title} photoSrc={SIGN_UP_PAGE_COPY.photoSrc}>
    <p className="text-body-md text-neutral-300">{SIGN_UP_PAGE_COPY.subtitle}</p>
    <SignUpForm returnPath={returnPath} />
  </CenteredCard>
);
