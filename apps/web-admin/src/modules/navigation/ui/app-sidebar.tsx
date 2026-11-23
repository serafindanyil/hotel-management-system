import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from '@/shared/ui';

import { NAVIGATION_GROUPS } from '../config/navigation-groups';
import { NavSection } from './nav-section';
import { NavUser } from './nav-user';
import { SidebarBrand } from './sidebar-brand';

export const AppSidebar = () => (
  <Sidebar collapsible="icon">
    <SidebarHeader>
      <SidebarBrand />
    </SidebarHeader>
    <SidebarContent>
      {NAVIGATION_GROUPS.map((group) => (
        <NavSection key={group.label} label={group.label} />
      ))}
    </SidebarContent>
    <SidebarFooter>
      <NavUser />
    </SidebarFooter>
    <SidebarRail />
  </Sidebar>
);
