import type { ServiceStatusBadgeProps } from '../types/service-ui-props';

import { Badge } from '@/shared/ui';

import { SERVICES_COPY } from '../config/service-copy';

export const ServiceStatusBadge = ({ isOnSale }: ServiceStatusBadgeProps) => (
  <Badge variant={isOnSale ? 'default' : 'secondary'}>
    {isOnSale ? SERVICES_COPY.onSale : SERVICES_COPY.offSale}
  </Badge>
);
