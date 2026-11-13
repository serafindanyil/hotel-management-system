import type { RoomCatalogView } from '../types/room-catalog-view';

import { useQuery } from '@tanstack/react-query';

import { getRoomsListInput, useRoomFilters } from '@/features/filter-rooms';
import { roomsListQueryOptions } from '@/shared/types';

import { ROOMS_STALE_TIME_MS } from '../config/room-catalog-copy';

const NO_ROOMS: never[] = [];

type ViewFlags = { isError: boolean; isPending: boolean; count: number };

const resolveView = ({ isError, isPending, count }: ViewFlags): RoomCatalogView => {
  if (isError) return 'error';
  if (isPending) return 'loading';
  return count === 0 ? 'empty' : 'ready';
};

export const useRoomCatalog = () => {
  const { state: filterState, actions } = useRoomFilters();
  const { data, isError, isPending, refetch } = useQuery({
    ...roomsListQueryOptions(getRoomsListInput(filterState.filters)),
    staleTime: ROOMS_STALE_TIME_MS,
  });
  const rooms = data ?? NO_ROOMS;
  const retry = (): void => {
    void refetch();
  };

  return {
    state: { view: resolveView({ isError, isPending, count: rooms.length }), rooms },
    actions: { retry, clearFilters: actions.clear },
  };
};
