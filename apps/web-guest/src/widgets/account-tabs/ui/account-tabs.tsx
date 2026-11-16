'use client';

import { usePathname } from 'next/navigation';

import { cn } from '@/shared/lib';
import { TextLink } from '@/shared/ui';

import { ACCOUNT_TABS, ACCOUNT_TABS_COPY } from '../config/account-tabs-copy';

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
          <TextLink
            key={href}
            href={href}
            aria-current={isActive ? 'page' : undefined}
            className={cn(
              'inline-flex min-h-touch-target items-center -mb-px border-b-2 text-label-md',
              isActive ? TAB_CLASSES.active : TAB_CLASSES.inactive,
            )}
          >
            {label}
          </TextLink>
        );
      })}
    </nav>
  );
};
