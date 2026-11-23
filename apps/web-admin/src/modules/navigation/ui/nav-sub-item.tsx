'use client';

import type { NavSubItemProps } from '../types/navigation-props';

import Link from 'next/link';

import { SidebarMenuSubButton, SidebarMenuSubItem } from '@/shared/ui';

import { isPathActive } from '../lib/is-path-active';
import { useCloseMobileSidebar } from '../model/use-close-mobile-sidebar';

export const NavSubItem = ({ item, pathname }: NavSubItemProps) => {
  const closeMobileSidebar = useCloseMobileSidebar();
  const isActive = isPathActive(pathname, item.href);

  return (
    <SidebarMenuSubItem>
      <SidebarMenuSubButton asChild isActive={isActive}>
        <Link
          href={item.href}
          aria-current={isActive ? 'page' : undefined}
          onClick={closeMobileSidebar}
        >
          <span>{item.title}</span>
        </Link>
      </SidebarMenuSubButton>
    </SidebarMenuSubItem>
  );
};
