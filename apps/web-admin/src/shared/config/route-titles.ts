import { ROUTES } from './routes';

export type RouteTitle = {
  title: string;
  group: string;
  href?: string;
};

const OVERVIEW_GROUP = 'Overview';
const CATALOG_GROUP = 'Catalog';
const ANALYTICS_GROUP = 'Analytics';
const ADMINISTRATION_GROUP = 'Administration';

export const ROUTE_TITLES: Readonly<Partial<Record<string, RouteTitle>>> = {
  [ROUTES.home]: { title: 'Dashboard', group: OVERVIEW_GROUP },
  [ROUTES.frontDesk]: { title: 'Front desk', group: OVERVIEW_GROUP },
  [ROUTES.bookings]: { title: 'Front desk', group: OVERVIEW_GROUP, href: ROUTES.frontDesk },
  [ROUTES.rooms]: { title: 'Rooms', group: CATALOG_GROUP },
  [ROUTES.newRoom]: { title: 'New room', group: CATALOG_GROUP },
  [ROUTES.services]: { title: 'Services', group: CATALOG_GROUP },
  [ROUTES.reports]: { title: 'Reports', group: ANALYTICS_GROUP },
  [ROUTES.reportsOccupancy]: { title: 'Occupancy', group: ANALYTICS_GROUP },
  [ROUTES.reportsRevenue]: { title: 'Revenue', group: ANALYTICS_GROUP },
  [ROUTES.reportsPopularity]: { title: 'Category popularity', group: ANALYTICS_GROUP },
  [ROUTES.reportsRegularClients]: { title: 'Regular clients', group: ANALYTICS_GROUP },
  [ROUTES.settings]: { title: 'Settings', group: ADMINISTRATION_GROUP },
};
