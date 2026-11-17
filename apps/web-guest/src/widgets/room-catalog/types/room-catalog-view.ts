import type { RoomSummaryResponse } from '@/shared/types';

export type RoomCatalogView = 'loading' | 'error' | 'empty' | 'ready';

export type RoomResultsProps = {
  view: RoomCatalogView;
  rooms: RoomSummaryResponse[];
  isBusy: boolean;
  onRetry: () => void;
  onClearFilters: () => void;
};

export type RoomCatalogProps = { title: string };
