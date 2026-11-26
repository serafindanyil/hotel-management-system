import type { LucideIcon } from 'lucide-react';

export type NavigationSubItem = { title: string; href: string };

export type NavigationItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  activePrefixes?: readonly string[];
  items?: readonly NavigationSubItem[];
};

export type NavigationGroup = { label: string; items: readonly NavigationItem[] };

export type RouteTitle = { title: string; group: string; href?: string };

export type BreadcrumbItemData = { label: string; href?: string };

export type BreadcrumbTrail = { group: string | null; items: BreadcrumbItemData[] };

export type DetailKind = 'room' | 'booking';

export type DetailPath = { kind: DetailKind; id: string; isValidId: boolean };

export type ThemeOption = { value: string; label: string; icon: LucideIcon };
