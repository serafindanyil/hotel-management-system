import type { ColumnDef } from '@tanstack/react-table';
import type { RegularClient } from '../types/report-types';
import type { RegularClientsTableProps } from '../types/report-ui-props';

import { formatMoney } from '@/shared/lib';
import { DataTable, sortableHeader } from '@/shared/ui';

import { REPORTS_COPY } from '../config/reports-copy';

const { columns, noEmail, tableLabel, empty } = REPORTS_COPY.regularClients;

const CLIENT_COLUMNS: ColumnDef<RegularClient>[] = [
  {
    id: 'name',
    accessorFn: (client) => client.name,
    ...sortableHeader(columns.name),
  },
  {
    id: 'email',
    accessorFn: (client) => client.email ?? noEmail,
    ...sortableHeader(columns.email),
  },
  {
    id: 'stays',
    accessorFn: (client) => client.stays,
    ...sortableHeader(columns.stays),
  },
  {
    id: 'nights',
    accessorFn: (client) => client.nights,
    ...sortableHeader(columns.nights),
  },
  {
    id: 'totalSpent',
    accessorFn: (client) => client.totalSpent.amountMinor,
    ...sortableHeader(columns.totalSpent),
    cell: ({ row }) => formatMoney(row.original.totalSpent.amountMinor),
  },
  {
    id: 'bonusPoints',
    accessorFn: (client) => client.bonusPoints,
    ...sortableHeader(columns.bonusPoints),
  },
  {
    id: 'lastStay',
    accessorFn: (client) => client.lastStayDate,
    ...sortableHeader(columns.lastStay),
  },
];

export const RegularClientsTable = ({ clients }: RegularClientsTableProps) => (
  <DataTable
    data={clients}
    columns={CLIENT_COLUMNS}
    emptyLabel={empty}
    ariaLabel={tableLabel}
    getRowId={(client) => client.guestId}
  />
);
