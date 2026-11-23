'use client';

import type { NavSectionProps } from '../types/navigation-props';

import { usePathname } from 'next/navigation';

import { SidebarGroup, SidebarGroupLabel, SidebarMenu } from '@/shared/ui';

import { NAVIGATION_GROUPS } from '../config/navigation-groups';
import { NavCollapsibleItem } from './nav-collapsible-item';
import { NavLinkItem } from './nav-link-item';

export const NavSection = ({ label }: NavSectionProps) => {
  const pathname = usePathname();
  const group = NAVIGATION_GROUPS.find((candidate) => candidate.label === label);

  if (!group) return null;

  return (
    <SidebarGroup>
      <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
      <SidebarMenu>
        {group.items.map((item) =>
          item.items ? (
            <NavCollapsibleItem key={item.href} item={item} pathname={pathname} />
          ) : (
            <NavLinkItem key={item.href} item={item} pathname={pathname} />
          ),
        )}
      </SidebarMenu>
    </SidebarGroup>
  );
};
