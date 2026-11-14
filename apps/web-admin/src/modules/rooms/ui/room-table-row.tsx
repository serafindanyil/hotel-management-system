import type { RoomRowProps } from '../types/room-ui-props';

import Link from 'next/link';

import { buildRoomRoute } from '@/shared/config';
import { formatMoney } from '@/shared/lib';
import { Button, TableCell, TableRow } from '@/shared/ui';

import { ROOMS_COPY } from '../config/room-copy';
import { ROOM_CATEGORY_LABELS } from '../config/room-labels';
import { RoomStatusBadge } from './room-status-badge';
import { RoomStatusButton } from './room-status-button';

export const RoomTableRow = ({ room }: RoomRowProps) => (
  <TableRow>
    <TableCell className="font-medium">{room.number}</TableCell>
    <TableCell>{ROOM_CATEGORY_LABELS[room.category]}</TableCell>
    <TableCell>{formatMoney(room.nightlyPrice.amountMinor)}</TableCell>
    <TableCell>{room.capacity}</TableCell>
    <TableCell>{room.beds}</TableCell>
    <TableCell>
      <RoomStatusBadge isOnSale={room.onSale} />
    </TableCell>
    <TableCell>
      <div className="flex gap-2">
        <Button asChild variant="outline" size="sm">
          <Link href={buildRoomRoute(room.id)}>{ROOMS_COPY.edit}</Link>
        </Button>
        <RoomStatusButton roomId={room.id} roomNumber={room.number} isOnSale={room.onSale} />
      </div>
    </TableCell>
  </TableRow>
);
