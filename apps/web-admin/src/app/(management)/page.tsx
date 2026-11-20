import { redirect } from 'next/navigation';

import { ROUTES } from '@/shared/config';

const ManagementHomeRoute = () => redirect(ROUTES.frontDesk);

export default ManagementHomeRoute;
