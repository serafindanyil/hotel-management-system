import type { RoomStatusBadgeProps } from '../types/room-ui-props';

import { Badge } from '@/shared/ui';

import { ROOMS_COPY } from '../config/room-copy';

export const RoomStatusBadge = ({ isOnSale }: RoomStatusBadgeProps) => (
  <Badge variant={isOnSale ? 'default' : 'secondary'}>
    {isOnSale ? ROOMS_COPY.onSale : ROOMS_COPY.offSale}
  </Badge>
);
