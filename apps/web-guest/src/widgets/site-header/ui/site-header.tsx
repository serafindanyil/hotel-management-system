'use client';

import Link from 'next/link';

import { HOTEL_NAME, ROUTES } from '@/shared/config';
import { cn } from '@/shared/lib';
import { TextLink } from '@/shared/ui';

import { SITE_HEADER_COPY } from '../config/site-header-copy';
import { useSiteHeader } from '../model/use-site-header';
import { HeaderAuth } from './header-auth';

export const SiteHeader = () => {
  const { state, actions } = useSiteHeader();

  return (
    <header className="border-b border-neutral-100 bg-surface-100">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 px-4 lg:flex-nowrap">
        <Link
          href={ROUTES.home}
          aria-label={SITE_HEADER_COPY.logoLabel}
          className="flex h-touch-target items-center text-title-md text-neutral-400"
        >
          {HOTEL_NAME}
        </Link>
        <button
          type="button"
          aria-expanded={state.isMenuOpen}
          aria-controls="site-header-nav"
          onClick={actions.toggleMenu}
          className="inline-flex h-touch-target items-center text-label-md text-neutral-400 lg:hidden"
        >
          {state.isMenuOpen ? SITE_HEADER_COPY.menuClose : SITE_HEADER_COPY.menuOpen}
        </button>
        <nav
          id="site-header-nav"
          aria-label={SITE_HEADER_COPY.navLabel}
          className={cn(
            'w-full flex-col gap-4 pb-4 lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-8 lg:pb-0',
            state.isMenuOpen ? 'flex' : 'hidden',
          )}
        >
          <TextLink href={ROUTES.rooms} aria-current={state.isRoomsActive ? 'page' : undefined}>
            {SITE_HEADER_COPY.rooms}
          </TextLink>
          <HeaderAuth status={state.status} signInHref={state.signInHref} />
        </nav>
      </div>
    </header>
  );
};
