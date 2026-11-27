'use client';

import type { ServiceRowProps } from '../types/service-ui-props';

import { buildStatusConfirm } from '@/shared/lib';
import { RowActionsMenu } from '@/shared/ui';

import { SERVICE_STATUS_COPY, SERVICES_COPY } from '../config/service-copy';
import { useServiceStatusAction } from '../model/use-service-status-action';

export const ServiceRowActions = ({ service, onEdit }: ServiceRowProps) => {
  const { state, actions } = useServiceStatusAction({
    serviceId: service.id,
    serviceName: service.name,
    isOnSale: service.onSale,
  });
  const statusLabel = service.onSale
    ? SERVICE_STATUS_COPY.withdrawLabel
    : SERVICE_STATUS_COPY.restoreLabel;

  return (
    <RowActionsMenu
      items={[
        { kind: 'callback', label: SERVICES_COPY.edit, onSelect: () => onEdit(service) },
        {
          kind: 'confirm',
          label: statusLabel,
          dialog: buildStatusConfirm({
            isOnSale: service.onSale,
            subject: service.name,
            copy: SERVICE_STATUS_COPY,
            state,
            actions,
          }),
        },
      ]}
    />
  );
};
