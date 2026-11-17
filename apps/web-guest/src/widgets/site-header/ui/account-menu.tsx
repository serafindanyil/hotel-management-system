'use client';

import { useRef } from 'react';

import { useSession } from '@/entities/user';
import { SignOutButton } from '@/features/auth';
import { LinkButton } from '@/shared/ui';

import { ACCOUNT_MENU_ITEM_CLASS } from '../config/account-menu-class';
import { ACCOUNT_MENU_LINKS, SITE_HEADER_COPY } from '../config/site-header-copy';
import { getAvatarInitial } from '../lib/get-avatar-initial';
import { useDismissMenu } from '../model/use-dismiss-menu';
import { usePathScopedOpen } from '../model/use-path-scoped-open';

export const AccountMenu = () => {
  const { user } = useSession();
  const menu = usePathScopedOpen();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  useDismissMenu({ isOpen: menu.isOpen, rootRef, triggerRef, onClose: menu.close });

  return (
    <div ref={rootRef} className="w-full lg:w-auto">
      <button
        ref={triggerRef}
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
        <ul className="flex flex-col gap-xs border border-neutral-400 bg-neutral-500 p-sm lg:absolute lg:top-full lg:right-margin lg:z-10 lg:mt-px lg:min-w-48">
          {ACCOUNT_MENU_LINKS.map(({ href, label }) => (
            <li key={href}>
              <LinkButton
                href={href}
                variant="secondary"
                onClick={menu.close}
                className={ACCOUNT_MENU_ITEM_CLASS}
              >
                {label}
              </LinkButton>
            </li>
          ))}
          <li>
            <SignOutButton className={ACCOUNT_MENU_ITEM_CLASS} />
          </li>
        </ul>
      )}
    </div>
  );
};
