import { usePathname } from 'next/navigation';

import { useSession } from '@/entities/user';

import { buildSignInHref } from '../lib/build-sign-in-href';
import { isRoomsPath } from '../lib/is-rooms-path';
import { usePathScopedOpen } from './use-path-scoped-open';

export const useSiteHeader = () => {
  const pathname = usePathname();
  const { status } = useSession();
  const menu = usePathScopedOpen();

  return {
    state: {
      status,
      isMenuOpen: menu.isOpen,
      isRoomsActive: isRoomsPath(pathname),
      signInHref: buildSignInHref(pathname),
    },
    actions: { toggleMenu: menu.toggle },
  };
};
