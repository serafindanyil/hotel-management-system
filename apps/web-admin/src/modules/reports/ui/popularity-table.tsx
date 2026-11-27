import type { ColumnDef } from '@tanstack/react-table';
import type { PopularityRow } from '../types/report-types';
import type { PopularityTableProps } from '../types/report-ui-props';

import { ROOM_CATEGORY_LABELS } from '@/shared/config';
import { DataTable, sortableHeader } from '@/shared/ui';

import { REPORTS_COPY } from '../config/reports-copy';

const { columns, tableHeading, empty } = REPORTS_COPY.popularity;

const POPULARITY_COLUMNS: ColumnDef<PopularityRow>[] = [
  {
    id: 'category',
    accessorFn: (row) => ROOM_CATEGORY_LABELS[row.category],
    ...sortableHeader(columns.category),
  },
  {
    id: 'bookings',
    accessorFn: (row) => row.bookings,
    ...sortableHeader(columns.bookings),
  },
  {
    id: 'nights',
    accessorFn: (row) => row.nights,
    ...sortableHeader(columns.nights),
  },
];

export const PopularityTable = ({ rows }: PopularityTableProps) => (
  <DataTable
    data={rows}
    columns={POPULARITY_COLUMNS}
    emptyLabel={empty}
    ariaLabel={tableHeading}
    getRowId={(row) => row.category}
  />
);
