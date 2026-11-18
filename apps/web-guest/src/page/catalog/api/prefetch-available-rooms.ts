import type { DehydratedState } from '@tanstack/react-query';

import type { PageSearchParams } from '@/features/filter-rooms';
import type { SearchDates } from '@/features/search-dates';

import { dehydrate } from '@tanstack/react-query';

import { getRoomsListInput, parseRoomFilters, toSearchParams } from '@/features/filter-rooms';
import { createQueryClient, isRuleViolatedError } from '@/shared/api';
import { availabilitySearchQueryOptions } from '@/shared/types';

export const prefetchAvailableRooms = async (
  params: PageSearchParams,
  dates: SearchDates,
): Promise<DehydratedState> => {
  const queryClient = createQueryClient();
  const input = { ...getRoomsListInput(parseRoomFilters(toSearchParams(params))), ...dates };
  try {
    await queryClient.fetchQuery({ ...availabilitySearchQueryOptions(input), retry: false });
  } catch (error) {
    if (!isRuleViolatedError(error)) throw error;
  }
  return dehydrate(queryClient);
};
