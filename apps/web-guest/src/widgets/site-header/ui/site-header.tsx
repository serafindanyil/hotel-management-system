'use client';

import { ROUTES } from '@/shared/config';
import { cn } from '@/shared/lib';
import { TextLink } from '@/shared/ui';

import { NAV_LINK_CLASS } from '../config/nav-link-class';
import { SITE_HEADER_COPY } from '../config/site-header-copy';
import { useSiteHeader } from '../model/use-site-header';
import { HeaderAuth } from './header-auth';
import { HeaderLogo } from './header-logo';
import { MenuToggle } from './menu-toggle';

export const SiteHeader = () => {
  const { state, actions } = useSiteHeader();

  return (
    <header
      className={cn(
        'sticky top-0 z-30 h-header border-b',
        state.animatesColour && 'transition-colors duration-state-change ease-state-change',
        state.isOverHero && '-mb-header',
        state.isSolid
          ? 'border-neutral-400 bg-neutral-500'
          : 'border-surface-100/20 bg-transparent',
      )}
    >
      <div className="relative mx-auto flex h-full max-w-container items-center justify-between px-margin-sm lg:px-margin">
        <HeaderLogo />
        <MenuToggle isOpen={state.isMenuOpen} onToggle={actions.toggleMenu} />
        <nav
          id={SITE_HEADER_COPY.menuId}
          aria-label={SITE_HEADER_COPY.navLabel}
          className={cn(
            'absolute inset-x-0 top-header flex-col gap-sm border-b border-neutral-400 bg-neutral-500 px-margin-sm py-lg shadow-menu lg:static lg:flex lg:flex-row lg:items-center lg:gap-xl lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none',
            state.isMenuOpen ? 'flex' : 'hidden',
          )}
        >
          <TextLink
            href={ROUTES.rooms}
            aria-current={state.isRoomsActive ? 'page' : undefined}
            className={NAV_LINK_CLASS}
          >
            {SITE_HEADER_COPY.rooms}
          </TextLink>
          <HeaderAuth status={state.status} signInHref={state.signInHref} />
        </nav>
      </div>
    </header>
  );
};
