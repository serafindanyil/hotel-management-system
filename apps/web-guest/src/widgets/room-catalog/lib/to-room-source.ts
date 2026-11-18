import type { UseQueryResult } from '@tanstack/react-query';

import type { RoomSummaryResponse } from '@/shared/types';
import type { RoomSource } from '../types/room-source';

const NO_ROOMS: RoomSummaryResponse[] = [];

export const toRoomSource = (result: UseQueryResult<RoomSummaryResponse[]>): RoomSource => ({
  rooms: result.data ?? NO_ROOMS,
  isError: result.isError,
  isPending: result.isPending,
  isPlaceholderData: result.isPlaceholderData,
  error: result.error,
  retry: () => {
    void result.refetch();
  },
});
