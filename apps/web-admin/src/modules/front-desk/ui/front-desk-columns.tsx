import Link from 'next/link';

import type { ColumnDef } from '@tanstack/react-table';
import type { BookingAction, FrontDeskBooking } from '../types/front-desk-types';

import { BOOKING_STATUS_LABELS, ROOM_CATEGORY_LABELS, buildBookingRoute } from '@/shared/config';
import { formatDateTime, formatMoney } from '@/shared/lib';
import { Badge, buildActionsColumn, sortableHeader } from '@/shared/ui';

import { FRONT_DESK_COPY } from '../config/front-desk-copy';
import { FrontDeskRowActions } from './front-desk-row-actions';

const { columns } = FRONT_DESK_COPY;

const FRONT_DESK_DATA_COLUMNS: ColumnDef<FrontDeskBooking>[] = [
  {
    id: 'guest',
    accessorFn: (booking) => booking.guestEmail ?? FRONT_DESK_COPY.noGuest,
    ...sortableHeader(columns.guest, { cellClassName: 'font-medium' }),
  },
  {
    id: 'room',
    accessorFn: (booking) => booking.room.number,
    header: columns.room,
    enableSorting: false,
    cell: ({ row }) => (
      <Link
        href={buildBookingRoute(row.original.id)}
        className="underline-offset-4 hover:underline"
      >
        {row.original.room.number} · {ROOM_CATEGORY_LABELS[row.original.room.category]}
      </Link>
    ),
  },
  {
    id: 'stay',
    accessorFn: (booking) => booking.checkIn,
    ...sortableHeader(columns.stay),
    cell: ({ row }) => FRONT_DESK_COPY.stay(row.original),
  },
  {
    id: 'guests',
    accessorFn: (booking) => booking.guests,
    ...sortableHeader(columns.guests),
  },
  {
    id: 'total',
    accessorFn: (booking) => booking.total.amountMinor,
    ...sortableHeader(columns.total),
    cell: ({ row }) => formatMoney(row.original.total.amountMinor),
  },
  {
    id: 'status',
    accessorFn: (booking) => booking.status,
    header: columns.status,
    enableSorting: false,
    cell: ({ row }) => (
      <Badge variant="secondary">{BOOKING_STATUS_LABELS[row.original.status]}</Badge>
    ),
  },
  {
    id: 'created',
    accessorFn: (booking) => booking.createdAt,
    ...sortableHeader(columns.created),
    cell: ({ row }) => formatDateTime(row.original.createdAt),
  },
];

export const buildFrontDeskColumns = (
  allowed: readonly BookingAction[],
): ColumnDef<FrontDeskBooking>[] => [
  ...FRONT_DESK_DATA_COLUMNS,
  buildActionsColumn(columns.actions, (booking) => (
    <FrontDeskRowActions booking={booking} actions={allowed} />
  )),
];
