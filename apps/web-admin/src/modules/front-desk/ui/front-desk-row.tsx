import type { FrontDeskRowProps } from '../types/front-desk-ui-props';

import Link from 'next/link';

import { BOOKING_STATUS_LABELS, ROOM_CATEGORY_LABELS, buildBookingRoute } from '@/shared/config';
import { formatDateTime, formatMoney } from '@/shared/lib';
import { Badge, TableCell, TableRow } from '@/shared/ui';

import { FRONT_DESK_COPY } from '../config/front-desk-copy';
import { BookingActionButton } from './booking-action-button';

export const FrontDeskRow = ({ booking, actions }: FrontDeskRowProps) => (
  <TableRow>
    <TableCell className="font-medium">{booking.guestEmail ?? FRONT_DESK_COPY.noGuest}</TableCell>
    <TableCell>
      <Link href={buildBookingRoute(booking.id)} className="underline-offset-4 hover:underline">
        {booking.room.number} · {ROOM_CATEGORY_LABELS[booking.room.category]}
      </Link>
    </TableCell>
    <TableCell>{FRONT_DESK_COPY.stay(booking)}</TableCell>
    <TableCell>{booking.guests}</TableCell>
    <TableCell>{formatMoney(booking.total.amountMinor)}</TableCell>
    <TableCell>
      <Badge variant="secondary">{BOOKING_STATUS_LABELS[booking.status]}</Badge>
    </TableCell>
    <TableCell>{formatDateTime(booking.createdAt)}</TableCell>
    <TableCell>
      <div className="flex gap-2">
        {actions.map((action) => (
          <BookingActionButton key={action} booking={booking} action={action} />
        ))}
      </div>
    </TableCell>
  </TableRow>
);
