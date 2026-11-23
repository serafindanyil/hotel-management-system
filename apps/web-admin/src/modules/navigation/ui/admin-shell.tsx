import type { AdminShellProps } from '../types/navigation-props';

import { SidebarInset, SidebarProvider } from '@/shared/ui';

import { AppSidebar } from './app-sidebar';
import { HeaderSidebar } from './header-sidebar';

export const AdminShell = ({ children, defaultOpen }: AdminShellProps) => (
  <SidebarProvider defaultOpen={defaultOpen}>
    <AppSidebar />
    <SidebarInset className="min-w-0">
      <HeaderSidebar />
      <div className="grid content-start gap-6 p-6">{children}</div>
    </SidebarInset>
  </SidebarProvider>
);
