import type { ColumnDef } from '@tanstack/react-table';
import type { BookingHistoryRow } from '../types/booking-types';
import type { BookingHistoryTableProps } from '../types/booking-ui-props';

import { DataTable, SectionCard } from '@/shared/ui';

import { BOOKING_DETAILS_COPY } from '../config/booking-copy';

const { historyColumns } = BOOKING_DETAILS_COPY;

const HISTORY_COLUMNS: ColumnDef<BookingHistoryRow>[] = [
  {
    accessorKey: 'action',
    header: historyColumns.action,
    meta: { cellClassName: 'font-medium' },
  },
  { accessorKey: 'role', header: historyColumns.role },
  { accessorKey: 'actorId', header: historyColumns.actorId },
  { accessorKey: 'at', header: historyColumns.at },
];

export const BookingHistoryTable = ({ history }: BookingHistoryTableProps) => (
  <SectionCard title={BOOKING_DETAILS_COPY.historyHeading}>
    <DataTable
      data={history}
      columns={HISTORY_COLUMNS}
      emptyLabel={BOOKING_DETAILS_COPY.noHistory}
      ariaLabel={BOOKING_DETAILS_COPY.historyHeading}
      getRowId={(entry) => entry.key}
    />
  </SectionCard>
);
