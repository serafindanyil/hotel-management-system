import type { ResetPasswordPageProps } from '../types/reset-password-page-props';

import { NewPasswordForm } from '@/features/auth';
import { CenteredCard } from '@/shared/ui';

import { RESET_PASSWORD_PAGE_COPY } from '../config/reset-password-page-copy';

export const ResetPasswordPage = ({ oobCode }: ResetPasswordPageProps) => (
  <CenteredCard title={RESET_PASSWORD_PAGE_COPY.title} photoSrc={RESET_PASSWORD_PAGE_COPY.photoSrc}>
    <NewPasswordForm oobCode={oobCode} />
  </CenteredCard>
);
