import type { NavigationGroup, RouteTitle } from '../types/navigation-types';

import { ROUTES } from '@/shared/config';

import { NAVIGATION_GROUPS } from './navigation-groups';

const EXTRA_ROUTE_TITLES: Readonly<Record<string, RouteTitle>> = {
  [ROUTES.newRoom]: { title: 'New room', group: 'Catalog' },
  [ROUTES.bookings]: { title: 'Front desk', group: 'Overview', href: ROUTES.frontDesk },
};

const listGroupRouteTitles = ({ label, items }: NavigationGroup): [string, RouteTitle][] =>
  items.flatMap(({ title, href, items: subItems = [] }) =>
    [{ title, href }, ...subItems].map((entry): [string, RouteTitle] => [
      entry.href,
      { title: entry.title, group: label },
    ]),
  );

export const ROUTE_TITLES: Readonly<Partial<Record<string, RouteTitle>>> = {
  ...Object.fromEntries(NAVIGATION_GROUPS.flatMap(listGroupRouteTitles)),
  ...EXTRA_ROUTE_TITLES,
};
