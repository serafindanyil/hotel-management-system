import type { StatusBadgeProps } from '@/shared/types';

import { Badge } from './badge';

export const StatusBadge = ({ isOnSale, onSaleLabel, offSaleLabel }: StatusBadgeProps) => (
  <Badge variant={isOnSale ? 'default' : 'secondary'}>
    {isOnSale ? onSaleLabel : offSaleLabel}
  </Badge>
);
