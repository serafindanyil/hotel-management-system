import type { DetailPath } from '../types/navigation-types';

import { ROUTE_TITLES } from '@/shared/config';

import { DETAIL_ID_PATTERN, DETAIL_KINDS, DETAIL_ROUTE_PATTERN } from '../config/detail-routes';

export const matchDetailPath = (pathname: string): DetailPath | null => {
  if (ROUTE_TITLES[pathname]) return null;
  const match = DETAIL_ROUTE_PATTERN.exec(pathname);
  const kind = match?.[1] ? DETAIL_KINDS[match[1]] : undefined;
  const id = match?.[2];
  if (!kind || !id) return null;
  return { kind, id, isValidId: DETAIL_ID_PATTERN.test(id) };
};
