import { useQuery } from '@tanstack/react-query';

import { isNotFoundError } from '@/shared/api';

import { adminRoomQueryOptions } from './room-queries';

export const useRoomEditor = (roomId: string) => {
  const query = useQuery(adminRoomQueryOptions(roomId));

  const handleRetry = (): void => {
    void query.refetch();
  };

  return {
    state: {
      status: query.status,
      room: query.data,
      isMissing: isNotFoundError(query.error),
    },
    actions: { retry: handleRetry },
  };
};
