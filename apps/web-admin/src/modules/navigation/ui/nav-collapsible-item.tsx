'use client';

import type { NavItemProps } from '../types/navigation-props';

import { ChevronRight } from 'lucide-react';

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
} from '@/shared/ui';

import { isItemActive } from '../lib/is-item-active';
import { useExpandedWhenActive } from '../model/use-expanded-when-active';
import { NavSubItem } from './nav-sub-item';

export const NavCollapsibleItem = ({ item, pathname }: NavItemProps) => {
  const { isOpen, setIsOpen } = useExpandedWhenActive(isItemActive(pathname, item));
  const Icon = item.icon;

  return (
    <Collapsible asChild open={isOpen} onOpenChange={setIsOpen} className="group/collapsible">
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
          <SidebarMenuButton tooltip={item.title}>
            <Icon />
            <span>{item.title}</span>
            <ChevronRight className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />
          </SidebarMenuButton>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SidebarMenuSub>
            {item.items?.map((subItem) => (
              <NavSubItem key={subItem.href} item={subItem} pathname={pathname} />
            ))}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  );
};
