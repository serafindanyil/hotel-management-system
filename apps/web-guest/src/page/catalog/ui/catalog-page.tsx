import type { CatalogPageProps } from '../types/catalog-page-props';

import { HydrationBoundary } from '@tanstack/react-query';

import { RoomCatalog } from '@/widgets/room-catalog';

import { prefetchCatalog } from '../api/prefetch-catalog';
import { CATALOG_PAGE_COPY } from '../config/catalog-page-copy';

export const CatalogPage = async ({ searchParams }: CatalogPageProps) => {
  const state = await prefetchCatalog(searchParams);

  return (
    <main className="flex flex-1 flex-col">
      <HydrationBoundary state={state}>
        <RoomCatalog title={CATALOG_PAGE_COPY.title} />
      </HydrationBoundary>
    </main>
  );
};
