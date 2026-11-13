import type { Metadata } from 'next';

import type { PageSearchParams } from '@/features/filter-rooms';

import { parseRoomFilters, toSearchParams } from '@/features/filter-rooms';
import { ROOM_CATEGORY_LABELS } from '@/entities/room';
import { HOTEL_NAME } from '@/shared/config';

import { CATALOG_PAGE_COPY } from '../config/catalog-page-copy';

export const buildCatalogMetadata = (params: PageSearchParams): Metadata => {
  const { category } = parseRoomFilters(toSearchParams(params));
  const heading = category
    ? `${ROOM_CATEGORY_LABELS[category]} ${CATALOG_PAGE_COPY.categoryTitleSuffix}`
    : CATALOG_PAGE_COPY.titleSuffix;
  return { title: `${heading} — ${HOTEL_NAME}`, description: CATALOG_PAGE_COPY.description };
};
