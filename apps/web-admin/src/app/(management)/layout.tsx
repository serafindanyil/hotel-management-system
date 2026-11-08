import { ManagerGuard } from '@/modules/auth';

const ManagementLayout = ({ children }: LayoutProps<'/'>) => (
  <ManagerGuard>{children}</ManagerGuard>
);

export default ManagementLayout;
