import type { ColumnDef } from '@tanstack/react-table';
import type { RevenueMonth } from '../types/report-types';
import type { RevenueTableProps } from '../types/report-ui-props';

import { formatMoney } from '@/shared/lib';
import { DataTable, sortableHeader } from '@/shared/ui';

import { REPORTS_COPY } from '../config/reports-copy';
import { formatMonthName } from '../lib/format-month-name';

const { columns, tableHeading, empty } = REPORTS_COPY.revenue;

const REVENUE_COLUMNS: ColumnDef<RevenueMonth>[] = [
  {
    id: 'month',
    accessorFn: (entry) => entry.month,
    ...sortableHeader(columns.month),
    cell: ({ row }) => formatMonthName(row.original.month),
  },
  {
    id: 'revenue',
    accessorFn: (entry) => entry.revenue.amountMinor,
    ...sortableHeader(columns.revenue),
    cell: ({ row }) => formatMoney(row.original.revenue.amountMinor),
  },
];

export const RevenueTable = ({ months }: RevenueTableProps) => (
  <DataTable
    data={months}
    columns={REVENUE_COLUMNS}
    emptyLabel={empty}
    ariaLabel={tableHeading}
    getRowId={(entry) => String(entry.month)}
  />
);
