import type { RevenueTableProps } from '../types/report-ui-props';

import { formatMoney } from '@/shared/lib';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/ui';

import { REPORTS_COPY } from '../config/reports-copy';
import { formatMonthName } from '../lib/format-month-name';

const { columns } = REPORTS_COPY.revenue;

export const RevenueTable = ({ months }: RevenueTableProps) => (
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>{columns.month}</TableHead>
        <TableHead>{columns.revenue}</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {months.map((entry) => (
        <TableRow key={entry.month}>
          <TableCell>{formatMonthName(entry.month)}</TableCell>
          <TableCell>{formatMoney(entry.revenue.amountMinor)}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);
