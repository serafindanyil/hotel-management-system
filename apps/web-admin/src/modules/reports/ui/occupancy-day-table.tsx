import type { ColumnDef } from '@tanstack/react-table';
import type { OccupancyDay } from '../types/report-types';
import type { OccupancyDaysProps } from '../types/report-ui-props';

import { formatRate } from '@/shared/lib';
import { DataTable, sortableHeader } from '@/shared/ui';

import { REPORTS_COPY } from '../config/reports-copy';

const { columns, tableHeading, empty } = REPORTS_COPY.occupancy;

const DAY_COLUMNS: ColumnDef<OccupancyDay>[] = [
  {
    id: 'date',
    accessorFn: (day) => day.date,
    ...sortableHeader(columns.date),
  },
  {
    id: 'held',
    accessorFn: (day) => day.roomNightsHeld,
    ...sortableHeader(columns.held),
  },
  {
    id: 'offered',
    accessorFn: (day) => day.roomNightsOffered,
    ...sortableHeader(columns.offered),
  },
  {
    id: 'rate',
    accessorFn: (day) => day.rate,
    ...sortableHeader(columns.rate),
    cell: ({ row }) => formatRate(row.original.rate),
  },
];

export const OccupancyDayTable = ({ days }: OccupancyDaysProps) => (
  <DataTable
    data={days}
    columns={DAY_COLUMNS}
    emptyLabel={empty}
    ariaLabel={tableHeading}
    getRowId={(day) => day.date}
  />
);
