import type { FrontDeskRowProps } from '../types/front-desk-ui-props';

import { ROOM_CATEGORY_LABELS } from '@/shared/config';
import { formatMoney } from '@/shared/lib';
import { TableCell, TableRow } from '@/shared/ui';

import { FRONT_DESK_COPY } from '../config/front-desk-copy';
import { BOOKING_ACTION_ORDER } from '../config/front-desk-rules';
import { formatCreatedAt } from '../lib/format-created-at';
import { BookingActionButton } from './booking-action-button';

export const FrontDeskRow = ({ booking }: FrontDeskRowProps) => (
  <TableRow>
    <TableCell className="font-medium">{booking.guestEmail ?? FRONT_DESK_COPY.noGuest}</TableCell>
    <TableCell>
      {booking.room.number} · {ROOM_CATEGORY_LABELS[booking.room.category]}
    </TableCell>
    <TableCell>{FRONT_DESK_COPY.stay(booking)}</TableCell>
    <TableCell>{booking.guests}</TableCell>
    <TableCell>{formatMoney(booking.total.amountMinor)}</TableCell>
    <TableCell>{formatCreatedAt(booking.createdAt)}</TableCell>
    <TableCell>
      <div className="flex gap-2">
        {BOOKING_ACTION_ORDER.map((action) => (
          <BookingActionButton key={action} booking={booking} action={action} />
        ))}
      </div>
    </TableCell>
  </TableRow>
);
