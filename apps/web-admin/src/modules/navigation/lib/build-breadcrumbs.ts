import type { BreadcrumbItemData, BreadcrumbTrail } from '../types/navigation-types';

import { ROUTES } from '@/shared/config';

import { ROUTE_TITLES } from '../config/route-titles';

type MatchedCrumb = BreadcrumbItemData & { group: string };

const listPrefixes = (pathname: string): string[] => {
  if (pathname === ROUTES.home) return [ROUTES.home];
  const segments = pathname.split('/').filter(Boolean);
  return segments.map((_, index) => `/${segments.slice(0, index + 1).join('/')}`);
};

const matchCrumb = (prefix: string): MatchedCrumb[] => {
  const entry = ROUTE_TITLES[prefix];
  return entry ? [{ label: entry.title, href: entry.href ?? prefix, group: entry.group }] : [];
};

const dropLastHref = (items: BreadcrumbItemData[]): BreadcrumbItemData[] =>
  items.map((item, index) => (index === items.length - 1 ? { label: item.label } : item));

export const buildBreadcrumbs = (pathname: string, detailLabel?: string): BreadcrumbTrail => {
  const matched = listPrefixes(pathname).flatMap(matchCrumb);
  const items = matched.map(({ label, href }) => ({ label, href }));
  return {
    group: matched[0]?.group ?? null,
    items: detailLabel ? [...items, { label: detailLabel }] : dropLastHref(items),
  };
};
