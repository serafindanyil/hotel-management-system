import type { DataTableInstanceProps } from '@/shared/types';

import { DataTableColumnPicker } from './data-table-column-picker';

export const DataTableToolbar = <TData,>({ table }: DataTableInstanceProps<TData>) => (
  <div className="flex items-center justify-between gap-2">
    <DataTableColumnPicker table={table} />
  </div>
);
