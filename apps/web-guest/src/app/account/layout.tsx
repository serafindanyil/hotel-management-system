import { AccountGuard } from '@/features/auth';

const AccountLayout = ({ children }: LayoutProps<'/account'>) => (
  <AccountGuard>{children}</AccountGuard>
);

export default AccountLayout;
