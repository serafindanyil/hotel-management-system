import { useQuery } from '@tanstack/react-query';

import { ApiError } from '@/shared/api';

import { adminRoomQueryOptions } from './room-queries';

const NOT_FOUND_STATUS = 404;

export const useRoomEditor = (roomId: string) => {
  const query = useQuery(adminRoomQueryOptions(roomId));

  const handleRetry = (): void => {
    void query.refetch();
  };

  return {
    state: {
      status: query.status,
      room: query.data,
      isMissing: query.error instanceof ApiError && query.error.status === NOT_FOUND_STATUS,
    },
    actions: { retry: handleRetry },
  };
};
