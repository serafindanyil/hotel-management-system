import type { RoomDetailsResponse } from '@/shared/types';

import { cache } from 'react';
import { z } from 'zod';

import { ApiError } from '@/shared/api';
import { roomsGet } from '@/shared/types';

import { NOT_FOUND_STATUS, ROOM_FETCH_TIMEOUT_MS } from '../config/room-details-page-copy';

export const fetchRoom = cache(async (roomId: string): Promise<RoomDetailsResponse | null> => {
  if (!z.uuid().safeParse(roomId).success) return null;
  try {
    return await roomsGet({ roomId }, { timeoutMs: ROOM_FETCH_TIMEOUT_MS });
  } catch (error) {
    if (error instanceof ApiError && error.status === NOT_FOUND_STATUS) return null;
    throw error;
  }
});
