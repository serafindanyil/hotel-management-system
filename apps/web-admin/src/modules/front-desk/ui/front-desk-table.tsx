import type { FrontDeskTableProps } from '../types/front-desk-ui-props';

import { Table, TableBody, TableHead, TableHeader, TableRow } from '@/shared/ui';

import { FRONT_DESK_COPY } from '../config/front-desk-copy';
import { FrontDeskRow } from './front-desk-row';

const COLUMN_LABELS = Object.values(FRONT_DESK_COPY.columns);

export const FrontDeskTable = ({ bookings, actions }: FrontDeskTableProps) => (
  <Table>
    <TableHeader>
      <TableRow>
        {COLUMN_LABELS.map((label) => (
          <TableHead key={label}>{label}</TableHead>
        ))}
      </TableRow>
    </TableHeader>
    <TableBody>
      {bookings.map((booking) => (
        <FrontDeskRow key={booking.id} booking={booking} actions={actions} />
      ))}
    </TableBody>
  </Table>
);
