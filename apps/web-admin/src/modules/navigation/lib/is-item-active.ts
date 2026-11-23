import type { NavigationItem } from '../types/navigation-types';

import { isPathActive } from './is-path-active';

export const isItemActive = (pathname: string, item: NavigationItem): boolean =>
  (item.activePrefixes ?? [item.href]).some((href) => isPathActive(pathname, href));
