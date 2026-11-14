import { useQuery } from '@tanstack/react-query';

import { adminSettingsQueryOptions } from './settings-queries';

export const useSettings = () => {
  const query = useQuery(adminSettingsQueryOptions());

  const handleRetry = (): void => {
    void query.refetch();
  };

  return { state: { status: query.status, settings: query.data }, actions: { retry: handleRetry } };
};
