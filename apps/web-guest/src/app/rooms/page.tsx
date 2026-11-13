import type { Metadata } from 'next';

import { buildCatalogMetadata, CatalogPage } from '@/page/catalog';

export const generateMetadata = async ({ searchParams }: PageProps<'/rooms'>): Promise<Metadata> =>
  buildCatalogMetadata(await searchParams);

const RoomsRoute = async ({ searchParams }: PageProps<'/rooms'>) => (
  <CatalogPage searchParams={await searchParams} />
);

export default RoomsRoute;
