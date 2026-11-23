import { cookies } from 'next/headers';

import { ManagerGuard } from '@/modules/auth';
import { AdminShell } from '@/modules/navigation';

const SIDEBAR_COOKIE_NAME = 'sidebar_state';

const ManagementLayout = async ({ children }: LayoutProps<'/'>) => {
  const cookieStore = await cookies();
  const isDefaultOpen = cookieStore.get(SIDEBAR_COOKIE_NAME)?.value !== 'false';

  return (
    <ManagerGuard>
      <AdminShell defaultOpen={isDefaultOpen}>{children}</AdminShell>
    </ManagerGuard>
  );
};

export default ManagementLayout;
