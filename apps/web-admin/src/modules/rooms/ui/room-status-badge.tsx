import type { RoomStatusBadgeProps } from '../types/room-ui-props';

import { StatusBadge } from '@/shared/ui';

import { ROOMS_COPY } from '../config/room-copy';

export const RoomStatusBadge = ({ isOnSale }: RoomStatusBadgeProps) => (
  <StatusBadge
    isOnSale={isOnSale}
    onSaleLabel={ROOMS_COPY.onSale}
    offSaleLabel={ROOMS_COPY.offSale}
  />
);
