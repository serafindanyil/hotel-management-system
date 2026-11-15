import type { QueryClient } from '@tanstack/react-query';

import { settingsReadQueryOptions } from '@/shared/types';

const SETTINGS_QUERY_ROOTS = [[settingsReadQueryOptions().queryKey[0]]] as const;

export const adminSettingsQueryOptions = () => ({
  ...settingsReadQueryOptions(),
  retry: false,
});

export const invalidateSettingsQueries = (queryClient: QueryClient): Promise<unknown> =>
  Promise.all(SETTINGS_QUERY_ROOTS.map((queryKey) => queryClient.invalidateQueries({ queryKey })));
