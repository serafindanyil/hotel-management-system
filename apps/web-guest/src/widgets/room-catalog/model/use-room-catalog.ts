import type { RoomCatalogView } from '../types/room-catalog-view';

import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { getRoomsListInput, useRoomFilters } from '@/features/filter-rooms';
import { ROOMS_STALE_TIME_MS } from '@/shared/config';
import { roomsListQueryOptions } from '@/shared/types';


const NO_ROOMS: never[] = [];

type ViewFlags = { isError: boolean; isPending: boolean; count: number };

const resolveView = ({ isError, isPending, count }: ViewFlags): RoomCatalogView => {
  if (isError) return 'error';
  if (isPending) return 'loading';
  return count === 0 ? 'empty' : 'ready';
};

export const useRoomCatalog = () => {
  const { state: filterState, actions } = useRoomFilters();
  const { data, isError, isPending, isPlaceholderData, refetch } = useQuery({
    ...roomsListQueryOptions(getRoomsListInput(filterState.filters)),
    staleTime: ROOMS_STALE_TIME_MS,
    placeholderData: keepPreviousData,
  });
  const rooms = data ?? NO_ROOMS;
  const retry = (): void => {
    void refetch();
  };

  return {
    state: {
      view: resolveView({ isError, isPending, count: rooms.length }),
      rooms,
      isBusy: isPlaceholderData,
    },
    actions: { retry, clearFilters: actions.clear },
  };
};
