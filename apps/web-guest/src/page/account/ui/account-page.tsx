import { AccountSummary } from '@/entities/user';
import { SignOutButton } from '@/features/auth';
import { CenteredCard } from '@/shared/ui';

import { ACCOUNT_PAGE_COPY } from '../config/account-page-copy';

export const AccountPage = () => (
  <CenteredCard title={ACCOUNT_PAGE_COPY.title}>
    <AccountSummary />
    <div>
      <SignOutButton />
    </div>
  </CenteredCard>
);
