import type { RoomFilters } from '@/features/filter-rooms';
import type { SearchDates } from '@/features/search-dates';
import type { RoomSource } from '../types/room-source';

import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { getRoomsListInput } from '@/features/filter-rooms';
import { ROOMS_STALE_TIME_MS } from '@/shared/config';
import { availabilitySearchQueryOptions } from '@/shared/types';

import { toRoomSource } from '../lib/to-room-source';

export const useAvailableRooms = (
  filters: RoomFilters,
  dates: SearchDates,
  isEnabled: boolean,
): RoomSource =>
  toRoomSource(
    useQuery({
      ...availabilitySearchQueryOptions({ ...getRoomsListInput(filters), ...dates }),
      enabled: isEnabled,
      staleTime: ROOMS_STALE_TIME_MS,
      placeholderData: keepPreviousData,
    }),
  );
