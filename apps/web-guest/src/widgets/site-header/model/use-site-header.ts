import { usePathname } from 'next/navigation';

import { useSession } from '@/entities/user';
import { ROUTES } from '@/shared/config';

import { SITE_HEADER_COPY } from '../config/site-header-copy';
import { buildSignInHref } from '../lib/build-sign-in-href';
import { isRoomsPath } from '../lib/is-rooms-path';
import { usePathScopedOpen } from './use-path-scoped-open';
import { useHasScrolledOnPath, useIsScrolledPast } from './use-header-overlay';

export const useSiteHeader = () => {
  const pathname = usePathname();
  const { status } = useSession();
  const menu = usePathScopedOpen();
  const isScrolled = useIsScrolledPast(SITE_HEADER_COPY.scrollThresholdPx);
  const isOverHero = pathname === ROUTES.home;
  const hasScrolledOnPath = useHasScrolledOnPath(pathname);

  return {
    state: {
      status,
      isMenuOpen: menu.isOpen,
      isRoomsActive: isRoomsPath(pathname),
      isOverHero,
      animatesColour: isOverHero && hasScrolledOnPath,
      isSolid: !isOverHero || isScrolled || menu.isOpen,
      signInHref: buildSignInHref(pathname),
    },
    actions: { toggleMenu: menu.toggle },
  };
};
