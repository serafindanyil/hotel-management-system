'use client';

import Link from 'next/link';

import { Hotel } from 'lucide-react';

import { ROUTES } from '@/shared/config';
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/shared/ui';

import { NAVIGATION_COPY } from '../config/navigation-copy';
import { useCloseMobileSidebar } from '../model/use-close-mobile-sidebar';

export const SidebarBrand = () => {
  const closeMobileSidebar = useCloseMobileSidebar();

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton asChild size="lg" tooltip={NAVIGATION_COPY.appName}>
          <Link href={ROUTES.home} onClick={closeMobileSidebar}>
            <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
              <Hotel className="size-4" />
            </div>
            <span className="truncate text-sm font-medium">{NAVIGATION_COPY.appName}</span>
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
};
