import type { ServiceStatusButtonProps } from '../types/service-ui-props';

import { useQueryClient } from '@tanstack/react-query';

import { useStatusAction } from '@/shared/lib';
import { serviceManagementRestore, serviceManagementWithdraw } from '@/shared/types';

import { SERVICE_ERROR_FALLBACK } from '../config/service-copy';
import { mapServiceError } from '../lib/map-service-error';
import { invalidateServiceQueries } from './service-queries';

export const useServiceStatusAction = ({
  serviceId,
  isOnSale,
}: Pick<ServiceStatusButtonProps, 'serviceId' | 'isOnSale'>) => {
  const queryClient = useQueryClient();

  return useStatusAction({
    isOnSale,
    withdraw: () => serviceManagementWithdraw({ serviceId }),
    restore: () => serviceManagementRestore({ serviceId }),
    onChanged: () => invalidateServiceQueries(queryClient),
    describeError: (error) => mapServiceError(error).message ?? SERVICE_ERROR_FALLBACK,
  });
};
