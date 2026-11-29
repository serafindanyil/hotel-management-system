'use client';

import { usePathname } from 'next/navigation';

import { SignOutButton } from '@/features/auth';
import { TextLink } from '@/shared/ui';

import { NAV_LINK_CLASS } from '../config/nav-link-class';
import { ACCOUNT_MENU_LINKS } from '../config/site-header-copy';
import { isPathActive } from '../lib/is-path-active';

export const MobileAccountLinks = () => {
  const pathname = usePathname();

  return (
    <div className="contents lg:hidden">
      {ACCOUNT_MENU_LINKS.map(({ href, label }) => (
        <TextLink
          key={href}
          href={href}
          aria-current={isPathActive(pathname, href) ? 'page' : undefined}
          className={NAV_LINK_CLASS}
        >
          {label}
        </TextLink>
      ))}
      <SignOutButton variant="outlineLight" className="w-full" />
    </div>
  );
};
