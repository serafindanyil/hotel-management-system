import { ROUTES } from '@/shared/config';

export const REPORT_TABS = [
  { href: ROUTES.reportsOccupancy, label: 'Occupancy' },
  { href: ROUTES.reportsPopularity, label: 'Popularity' },
  { href: ROUTES.reportsRevenue, label: 'Revenue' },
  { href: ROUTES.reportsRegularClients, label: 'Regular clients' },
] as const;
