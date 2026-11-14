'use client';

import type { ManagementShellProps } from '../types/navigation-props';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { SessionEmail, SignOutButton } from '@/modules/auth';
import { cn } from '@/shared/lib';

import { NAVIGATION_COPY, NAVIGATION_LINKS } from '../config/navigation-copy';

const isActivePath = (pathname: string, href: string): boolean =>
  pathname === href || pathname.startsWith(`${href}/`);

export const ManagementShell = ({ children }: ManagementShellProps) => {
  const pathname = usePathname();

  return (
    <div className="flex min-h-svh flex-col">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b px-6 py-3">
        <div className="flex items-center gap-6">
          <span className="font-medium">{NAVIGATION_COPY.appName}</span>
          <nav aria-label={NAVIGATION_COPY.label} className="flex items-center gap-4">
            {NAVIGATION_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActivePath(pathname, link.href) ? 'page' : undefined}
                className={cn(
                  'text-sm text-muted-foreground hover:text-foreground',
                  isActivePath(pathname, link.href) && 'font-medium text-foreground',
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <SessionEmail />
          <SignOutButton />
        </div>
      </header>
      <main className="grid content-start gap-6 p-6">{children}</main>
    </div>
  );
};
