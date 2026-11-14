import type { ServiceStatusButtonProps } from '../types/service-ui-props';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

import {
  serviceManagementRestoreMutationOptions,
  serviceManagementWithdrawMutationOptions,
} from '@/shared/types';

import { SERVICE_ERROR_FALLBACK } from '../config/service-copy';
import { mapServiceError } from '../lib/map-service-error';
import { invalidateServiceQueries } from './service-queries';

export const useServiceStatusAction = ({
  serviceId,
  isOnSale,
}: Pick<ServiceStatusButtonProps, 'serviceId' | 'isOnSale'>) => {
  const queryClient = useQueryClient();
  const [isOpen, setIsOpen] = useState(false);
  const withdraw = useMutation(serviceManagementWithdrawMutationOptions());
  const restore = useMutation(serviceManagementRestoreMutationOptions());
  const mutation = isOnSale ? withdraw : restore;

  const handleOpenChange = (open: boolean): void => {
    if (mutation.isPending) return;
    mutation.reset();
    setIsOpen(open);
  };

  const handleConfirm = (): void => {
    mutation.mutate(
      { serviceId },
      {
        onSuccess: async () => {
          await invalidateServiceQueries(queryClient);
          setIsOpen(false);
        },
      },
    );
  };

  return {
    state: {
      isOpen,
      isPending: mutation.isPending,
      errorMessage: mutation.error
        ? (mapServiceError(mutation.error).message ?? SERVICE_ERROR_FALLBACK)
        : undefined,
    },
    actions: { openChange: handleOpenChange, confirm: handleConfirm },
  };
};
