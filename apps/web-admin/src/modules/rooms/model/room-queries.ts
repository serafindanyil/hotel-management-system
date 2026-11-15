import type { QueryClient } from '@tanstack/react-query';

import { roomsGetQueryOptions, roomsListQueryOptions } from '@/shared/types';

const ROOM_QUERY_ROOTS = [
  [roomsListQueryOptions().queryKey[0]],
  [roomsGetQueryOptions({ roomId: '' }).queryKey[0]],
] as const;

export const adminRoomsQueryOptions = () => ({
  ...roomsListQueryOptions({ includeOffSale: true }),
  retry: false,
});

export const adminRoomQueryOptions = (roomId: string) => ({
  ...roomsGetQueryOptions({ roomId }),
  retry: false,
});

export const invalidateRoomQueries = (queryClient: QueryClient): Promise<unknown> =>
  Promise.all(ROOM_QUERY_ROOTS.map((queryKey) => queryClient.invalidateQueries({ queryKey })));
