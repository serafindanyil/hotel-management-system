import type { RegularClientsTableProps } from '../types/report-ui-props';

import { formatMoney } from '@/shared/lib';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/ui';

import { REPORTS_COPY } from '../config/reports-copy';

const { columns, noEmail, tableLabel } = REPORTS_COPY.regularClients;

export const RegularClientsTable = ({ clients }: RegularClientsTableProps) => (
  <Table aria-label={tableLabel}>
    <TableHeader>
      <TableRow>
        <TableHead>{columns.name}</TableHead>
        <TableHead>{columns.email}</TableHead>
        <TableHead>{columns.stays}</TableHead>
        <TableHead>{columns.nights}</TableHead>
        <TableHead>{columns.totalSpent}</TableHead>
        <TableHead>{columns.bonusPoints}</TableHead>
        <TableHead>{columns.lastStay}</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {clients.map((client) => (
        <TableRow key={client.guestId}>
          <TableCell>{client.name}</TableCell>
          <TableCell>{client.email ?? noEmail}</TableCell>
          <TableCell>{client.stays}</TableCell>
          <TableCell>{client.nights}</TableCell>
          <TableCell>{formatMoney(client.totalSpent.amountMinor)}</TableCell>
          <TableCell>{client.bonusPoints}</TableCell>
          <TableCell>{client.lastStayDate}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);
