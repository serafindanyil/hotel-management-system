import type { ForgotPasswordPageProps } from '../types/forgot-password-page-props';

import { PasswordResetRequestForm } from '@/features/auth';
import { CenteredCard } from '@/shared/ui';

import { FORGOT_PASSWORD_PAGE_COPY } from '../config/forgot-password-page-copy';

export const ForgotPasswordPage = ({ initialEmail }: ForgotPasswordPageProps) => (
  <CenteredCard title={FORGOT_PASSWORD_PAGE_COPY.title} photoSrc={FORGOT_PASSWORD_PAGE_COPY.photoSrc}>
    <PasswordResetRequestForm initialEmail={initialEmail} />
  </CenteredCard>
);
