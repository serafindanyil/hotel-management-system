import type { PopularityTableProps } from '../types/report-ui-props';

import { ROOM_CATEGORY_LABELS } from '@/shared/config';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/ui';

import { REPORTS_COPY } from '../config/reports-copy';

const { columns } = REPORTS_COPY.popularity;

export const PopularityTable = ({ rows }: PopularityTableProps) => (
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>{columns.category}</TableHead>
        <TableHead>{columns.bookings}</TableHead>
        <TableHead>{columns.nights}</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {rows.map((row) => (
        <TableRow key={row.category}>
          <TableCell>{ROOM_CATEGORY_LABELS[row.category]}</TableCell>
          <TableCell>{row.bookings}</TableCell>
          <TableCell>{row.nights}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);
