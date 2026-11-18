import type { RoomFilters } from '@/features/filter-rooms';
import type { RoomSource } from '../types/room-source';

import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { getRoomsListInput } from '@/features/filter-rooms';
import { ROOMS_STALE_TIME_MS } from '@/shared/config';
import { roomsListQueryOptions } from '@/shared/types';

import { toRoomSource } from '../lib/to-room-source';

export const useRoomList = (filters: RoomFilters, isEnabled: boolean): RoomSource =>
  toRoomSource(
    useQuery({
      ...roomsListQueryOptions(getRoomsListInput(filters)),
      enabled: isEnabled,
      staleTime: ROOMS_STALE_TIME_MS,
      placeholderData: keepPreviousData,
    }),
  );
