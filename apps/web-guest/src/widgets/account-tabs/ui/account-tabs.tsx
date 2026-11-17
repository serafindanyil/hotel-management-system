'use client';

import Link from 'next/link';

import { usePathname } from 'next/navigation';

import { cn } from '@/shared/lib';

import { ACCOUNT_TABS, ACCOUNT_TABS_COPY } from '../config/account-tabs-copy';

const TAB_BASE_CLASS =
  'inline-flex min-h-touch-target items-center -mb-px border-b-2 text-label-md transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-300 focus-visible:outline-offset-2';
const TAB_CLASSES = {
  active: 'border-primary-300 font-medium text-neutral-400',
  inactive: 'border-transparent text-neutral-300 hover:text-neutral-400',
} as const satisfies Record<'active' | 'inactive', string>;

const isTabActive = (pathname: string, href: string): boolean => pathname.startsWith(href);

export const AccountTabs = () => {
  const pathname = usePathname();
  return (
    <nav aria-label={ACCOUNT_TABS_COPY.navLabel} className="flex items-center gap-xl border-b border-neutral-100">
      {ACCOUNT_TABS.map(({ href, label }) => {
        const isActive = isTabActive(pathname, href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={isActive ? 'page' : undefined}
            className={cn(TAB_BASE_CLASS, isActive ? TAB_CLASSES.active : TAB_CLASSES.inactive)}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
};
