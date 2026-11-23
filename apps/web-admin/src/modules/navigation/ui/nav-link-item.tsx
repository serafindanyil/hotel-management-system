'use client';

import type { NavItemProps } from '../types/navigation-props';

import Link from 'next/link';

import { SidebarMenuButton, SidebarMenuItem } from '@/shared/ui';

import { isItemActive } from '../lib/is-item-active';
import { useCloseMobileSidebar } from '../model/use-close-mobile-sidebar';

export const NavLinkItem = ({ item, pathname }: NavItemProps) => {
  const closeMobileSidebar = useCloseMobileSidebar();
  const isActive = isItemActive(pathname, item);
  const Icon = item.icon;

  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild tooltip={item.title} isActive={isActive}>
        <Link
          href={item.href}
          aria-current={isActive ? 'page' : undefined}
          onClick={closeMobileSidebar}
        >
          <Icon />
          <span>{item.title}</span>
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
};
