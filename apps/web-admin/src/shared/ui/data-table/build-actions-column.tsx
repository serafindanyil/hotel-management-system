import type { ColumnDef } from '@tanstack/react-table';
import type { ReactNode } from 'react';

export const buildActionsColumn = <TData,>(
  label: string,
  renderCell: (row: TData) => ReactNode,
): ColumnDef<TData> => ({
  id: 'actions',
  header: () => <span className="sr-only">{label}</span>,
  enableHiding: false,
  enableSorting: false,
  cell: ({ row }) => renderCell(row.original),
  meta: { headClassName: 'w-12', cellClassName: 'text-right' },
});
