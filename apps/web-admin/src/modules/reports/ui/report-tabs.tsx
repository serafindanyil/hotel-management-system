'use client';

import Link from 'next/link';

import { usePathname } from 'next/navigation';

import { cn } from '@/shared/lib';

import { REPORT_TABS } from '../config/report-tabs';
import { REPORTS_COPY } from '../config/reports-copy';

export const ReportTabs = () => {
  const pathname = usePathname();

  return (
    <nav aria-label={REPORTS_COPY.tabsLabel} className="flex items-center gap-4 border-b">
      {REPORT_TABS.map((tab) => {
        const isActive = pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={isActive ? 'page' : undefined}
            className={cn(
              '-mb-px border-b-2 border-transparent px-1 pb-2 text-sm text-muted-foreground hover:text-foreground',
              isActive && 'border-foreground font-medium text-foreground',
            )}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
};
