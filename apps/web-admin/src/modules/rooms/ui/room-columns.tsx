import type { ColumnDef } from '@tanstack/react-table';
import type { RoomSummaryResponse } from '@/shared/types';

import { ROOM_CATEGORY_LABELS } from '@/shared/config';
import { formatMoney } from '@/shared/lib';
import { buildActionsColumn, sortableHeader } from '@/shared/ui';

import { ROOMS_COPY } from '../config/room-copy';
import { RoomRowActions } from './room-row-actions';
import { RoomStatusBadge } from './room-status-badge';

const { columns } = ROOMS_COPY;

export const ROOM_COLUMNS: ColumnDef<RoomSummaryResponse>[] = [
  {
    id: 'number',
    accessorFn: (room) => room.number,
    ...sortableHeader(columns.number, { cellClassName: 'font-medium' }),
  },
  {
    id: 'category',
    accessorFn: (room) => ROOM_CATEGORY_LABELS[room.category],
    ...sortableHeader(columns.category),
  },
  {
    id: 'price',
    accessorFn: (room) => room.nightlyPrice.amountMinor,
    ...sortableHeader(columns.price),
    cell: ({ row }) => formatMoney(row.original.nightlyPrice.amountMinor),
  },
  {
    id: 'capacity',
    accessorFn: (room) => room.capacity,
    ...sortableHeader(columns.capacity),
  },
  {
    id: 'beds',
    accessorFn: (room) => room.beds,
    ...sortableHeader(columns.beds),
  },
  {
    id: 'status',
    accessorFn: (room) => room.onSale,
    header: columns.status,
    enableSorting: false,
    cell: ({ row }) => <RoomStatusBadge isOnSale={row.original.onSale} />,
  },
  buildActionsColumn(columns.actions, (room) => <RoomRowActions room={room} />),
];
