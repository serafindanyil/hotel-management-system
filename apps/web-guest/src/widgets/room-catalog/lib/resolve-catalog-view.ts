import type { RoomCatalogView } from '../types/room-catalog-view';

type ViewFlags = { isError: boolean; isPending: boolean; count: number };

export const resolveCatalogView = ({ isError, isPending, count }: ViewFlags): RoomCatalogView => {
  if (isError) return 'error';
  if (isPending) return 'loading';
  return count === 0 ? 'empty' : 'ready';
};
