import { ManagerGuard } from '@/modules/auth';
import { ManagementShell } from '@/modules/navigation';

const ManagementLayout = ({ children }: LayoutProps<'/'>) => (
  <ManagerGuard>
    <ManagementShell>{children}</ManagementShell>
  </ManagerGuard>
);

export default ManagementLayout;
