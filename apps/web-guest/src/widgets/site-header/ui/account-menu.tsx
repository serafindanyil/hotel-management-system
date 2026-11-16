'use client';

import { useSession } from '@/entities/user';
import { SignOutButton } from '@/features/auth';
import { TextLink } from '@/shared/ui';

import { ACCOUNT_MENU_LINKS, SITE_HEADER_COPY } from '../config/site-header-copy';
import { getAvatarInitial } from '../lib/get-avatar-initial';
import { usePathScopedOpen } from '../model/use-path-scoped-open';

export const AccountMenu = () => {
  const { user } = useSession();
  const menu = usePathScopedOpen();

  return (
    <div className="relative w-full lg:w-auto">
      <button
        type="button"
        aria-expanded={menu.isOpen}
        onClick={menu.toggle}
        className="inline-flex h-touch-target items-center gap-2 text-label-md text-surface-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-100"
      >
        <span
          aria-hidden
          className="inline-flex size-8 items-center justify-center rounded-full bg-primary-300 text-label-sm font-medium text-surface-100"
        >
          {getAvatarInitial(user?.email ?? null)}
        </span>
        {SITE_HEADER_COPY.accountMenu}
      </button>
      {menu.isOpen && (
        <ul className="flex flex-col gap-xs border border-neutral-400 bg-neutral-500 p-sm lg:absolute lg:top-full lg:right-0 lg:z-10 lg:min-w-48">
          {ACCOUNT_MENU_LINKS.map(({ href, label }) => (
            <li key={href}>
              <TextLink
                href={href}
                className="flex min-h-touch-target items-center px-3 text-surface-100"
              >
                {label}
              </TextLink>
            </li>
          ))}
          <li>
            <SignOutButton className="w-full justify-start text-surface-100 lg:hover:bg-surface-100/15" />
          </li>
        </ul>
      )}
    </div>
  );
};
