import type { NavigationGroup } from '../types/navigation-types';

import {
  BedDouble,
  ChartColumn,
  ConciergeBell,
  LayoutDashboard,
  Settings,
  Sparkles,
} from 'lucide-react';

import { ROUTES } from '@/shared/config';

export const NAVIGATION_GROUPS: readonly NavigationGroup[] = [
  {
    label: 'Overview',
    items: [
      { title: 'Dashboard', href: ROUTES.home, icon: LayoutDashboard },
      {
        title: 'Front desk',
        href: ROUTES.frontDesk,
        icon: ConciergeBell,
        activePrefixes: [ROUTES.frontDesk, ROUTES.bookings],
      },
    ],
  },
  {
    label: 'Catalog',
    items: [
      { title: 'Rooms', href: ROUTES.rooms, icon: BedDouble },
      { title: 'Services', href: ROUTES.services, icon: Sparkles },
    ],
  },
  {
    label: 'Analytics',
    items: [
      {
        title: 'Reports',
        href: ROUTES.reports,
        icon: ChartColumn,
        items: [
          { title: 'Occupancy', href: ROUTES.reportsOccupancy },
          { title: 'Revenue', href: ROUTES.reportsRevenue },
          { title: 'Category popularity', href: ROUTES.reportsPopularity },
          { title: 'Regular clients', href: ROUTES.reportsRegularClients },
        ],
      },
    ],
  },
  {
    label: 'Administration',
    items: [{ title: 'Settings', href: ROUTES.settings, icon: Settings }],
  },
];
