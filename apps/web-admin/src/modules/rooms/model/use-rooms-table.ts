import { useQuery } from '@tanstack/react-query';

import { adminRoomsQueryOptions } from './room-queries';

export const useRoomsTable = () => {
  const query = useQuery(adminRoomsQueryOptions());

  const handleRetry = (): void => {
    void query.refetch();
  };

  return {
    state: { status: query.status, rooms: query.data ?? [] },
    actions: { retry: handleRetry },
  };
};
