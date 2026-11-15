import type { ServiceStatusBadgeProps } from '../types/service-ui-props';

import { StatusBadge } from '@/shared/ui';

import { SERVICES_COPY } from '../config/service-copy';

export const ServiceStatusBadge = ({ isOnSale }: ServiceStatusBadgeProps) => (
  <StatusBadge
    isOnSale={isOnSale}
    onSaleLabel={SERVICES_COPY.onSale}
    offSaleLabel={SERVICES_COPY.offSale}
  />
);
