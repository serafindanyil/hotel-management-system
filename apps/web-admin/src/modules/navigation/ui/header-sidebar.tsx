import { Separator, SidebarTrigger } from '@/shared/ui';

import { AppBreadcrumbs } from './app-breadcrumbs';
import { ThemeToggle } from './theme-toggle';

export const HeaderSidebar = () => (
  <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 border-b bg-background px-4">
    <SidebarTrigger className="-ml-1" />
    <Separator orientation="vertical" className="mr-2 data-[orientation=vertical]:h-4" />
    <AppBreadcrumbs />
    <div className="ml-auto">
      <ThemeToggle />
    </div>
  </header>
);
