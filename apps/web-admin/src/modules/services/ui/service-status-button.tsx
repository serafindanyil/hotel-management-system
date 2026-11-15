'use client';

import type { ServiceStatusButtonProps } from '../types/service-ui-props';

import { StatusActionButton } from '@/shared/ui';

import { SERVICE_STATUS_COPY } from '../config/service-copy';
import { useServiceStatusAction } from '../model/use-service-status-action';

export const ServiceStatusButton = ({
  serviceId,
  serviceName,
  isOnSale,
}: ServiceStatusButtonProps) => {
  const { state, actions } = useServiceStatusAction({ serviceId, serviceName, isOnSale });

  return (
    <StatusActionButton
      isOnSale={isOnSale}
      subject={serviceName}
      copy={SERVICE_STATUS_COPY}
      state={state}
      actions={actions}
    />
  );
};
