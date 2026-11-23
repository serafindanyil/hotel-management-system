import type { ReactNode } from 'react';
import type { NavigationItem, NavigationSubItem } from './navigation-types';

export type AdminShellProps = { children: ReactNode; defaultOpen: boolean };

export type NavSectionProps = { label: string };

export type NavItemProps = { item: NavigationItem; pathname: string };

export type NavSubItemProps = { item: NavigationSubItem; pathname: string };
