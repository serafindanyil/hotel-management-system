import type { QueryClient } from '@tanstack/react-query';

import { servicesListQueryOptions } from '@/shared/types';

const SERVICE_QUERY_ROOTS = [[servicesListQueryOptions().queryKey[0]]] as const;

export const adminServicesQueryOptions = () => ({
  ...servicesListQueryOptions({ includeOffSale: true }),
  retry: false,
});

export const invalidateServiceQueries = (queryClient: QueryClient): Promise<unknown> =>
  Promise.all(SERVICE_QUERY_ROOTS.map((queryKey) => queryClient.invalidateQueries({ queryKey })));
