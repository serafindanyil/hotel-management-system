import type { RoomSummaryResponse } from '@/shared/types';

export type RoomCatalogView = 'loading' | 'error' | 'refused' | 'empty' | 'ready';

export type RoomResultsProps = {
  view: RoomCatalogView;
  rooms: RoomSummaryResponse[];
  message: string;
  isBusy: boolean;
  onRetry: () => void;
  onClearFilters: () => void;
};

export type RoomCatalogProps = { title: string };
