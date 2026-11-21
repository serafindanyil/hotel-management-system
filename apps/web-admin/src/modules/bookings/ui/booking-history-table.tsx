import type { BookingHistoryTableProps } from '../types/booking-ui-props';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/ui';

import { BOOKING_DETAILS_COPY } from '../config/booking-copy';

const COLUMN_LABELS = Object.values(BOOKING_DETAILS_COPY.historyColumns);

export const BookingHistoryTable = ({ history }: BookingHistoryTableProps) => (
  <section className="grid gap-3">
    <h2 className="text-lg font-semibold">{BOOKING_DETAILS_COPY.historyHeading}</h2>
    <Table>
      <TableHeader>
        <TableRow>
          {COLUMN_LABELS.map((label) => (
            <TableHead key={label}>{label}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {history.map((entry) => (
          <TableRow key={entry.key}>
            <TableCell className="font-medium">{entry.action}</TableCell>
            <TableCell>{entry.role}</TableCell>
            <TableCell>{entry.actorId}</TableCell>
            <TableCell>{entry.at}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </section>
);
