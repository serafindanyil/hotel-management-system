import type { DehydratedState } from '@tanstack/react-query';

import type { PageSearchParams } from '@/features/filter-rooms';

import { dehydrate } from '@tanstack/react-query';

import { getRoomsListInput, parseRoomFilters, toSearchParams } from '@/features/filter-rooms';
import { createQueryClient } from '@/shared/api';
import { roomsListQueryOptions } from '@/shared/types';

export const prefetchRooms = async (params: PageSearchParams): Promise<DehydratedState> => {
  const queryClient = createQueryClient();
  const input = getRoomsListInput(parseRoomFilters(toSearchParams(params)));
  await queryClient.fetchQuery({ ...roomsListQueryOptions(input), retry: false });
  return dehydrate(queryClient);
};
