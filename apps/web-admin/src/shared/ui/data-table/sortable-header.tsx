import type { ColumnDef } from '@tanstack/react-table';
import type { DataTableColumnMeta } from '@/shared/types';

import { DataTableSortHeader } from './data-table-sort-header';

export const sortableHeader = <TData,>(
  label: string,
  meta: Omit<DataTableColumnMeta, 'label'> = {},
): Pick<ColumnDef<TData>, 'header' | 'meta'> => ({
  header: ({ column }) => <DataTableSortHeader column={column} label={label} />,
  meta: { ...meta, label },
});
