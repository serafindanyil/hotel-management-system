import type { SearchDates, StaySearch } from '@/features/search-dates';
import type { RoomCatalogView } from '../types/room-catalog-view';
import type { RoomSource } from '../types/room-source';

import { useSearchParams } from 'next/navigation';

import { useRoomFilters } from '@/features/filter-rooms';
import { resolveStaySearch } from '@/features/search-dates';
import { isRuleViolatedError } from '@/shared/api';

import { ROOM_CATALOG_COPY } from '../config/room-catalog-copy';
import { resolveCatalogView } from '../lib/resolve-catalog-view';
import { useAvailableRooms } from './use-available-rooms';
import { useRoomList } from './use-room-list';

const NO_DATES: SearchDates = { checkIn: '', checkOut: '' };

type CatalogOutcome = { view: RoomCatalogView; message: string };

const getSearchDates = (search: StaySearch): SearchDates =>
  search.kind === 'dated' ? search.dates : NO_DATES;

const resolveOutcome = (search: StaySearch, source: RoomSource): CatalogOutcome => {
  if (search.kind === 'invalid') return { view: 'refused', message: ROOM_CATALOG_COPY.invalidDates };
  if (isRuleViolatedError(source.error)) return { view: 'refused', message: source.error.message };
  const view = resolveCatalogView({
    isError: source.isError,
    isPending: source.isPending,
    count: source.rooms.length,
  });
  return { view, message: '' };
};

export const useRoomCatalog = () => {
  const { state: filterState, actions } = useRoomFilters();
  const search = resolveStaySearch(useSearchParams());
  const list = useRoomList(filterState.filters, search.kind === 'undated');
  const available = useAvailableRooms(
    filterState.filters,
    getSearchDates(search),
    search.kind === 'dated',
  );
  const source = search.kind === 'dated' ? available : list;
  const { view, message } = resolveOutcome(search, source);

  return {
    state: { view, message, rooms: source.rooms, isBusy: source.isPlaceholderData },
    actions: { retry: source.retry, clearFilters: actions.clear },
  };
};
