import type { RoomSaleStatusCardProps } from '../types/room-ui-props';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui';

import { ROOM_EDITOR_COPY } from '../config/room-copy';
import { RoomStatusBadge } from './room-status-badge';
import { RoomStatusButton } from './room-status-button';

export const RoomSaleStatusCard = ({ room }: RoomSaleStatusCardProps) => (
  <Card className="max-w-2xl">
    <CardHeader>
      <CardTitle>{ROOM_EDITOR_COPY.saleStatus}</CardTitle>
      <CardDescription>{ROOM_EDITOR_COPY.saleStatusDescription}</CardDescription>
    </CardHeader>
    <CardContent className="flex items-center gap-3">
      <RoomStatusBadge isOnSale={room.onSale} />
      <RoomStatusButton roomId={room.id} roomNumber={room.number} isOnSale={room.onSale} />
    </CardContent>
  </Card>
);
