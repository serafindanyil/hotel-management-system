import type { Column, ColumnDef, Table as TableInstance } from '@tanstack/react-table';

export type DataTableColumnMeta = {
  label?: string;
  headClassName?: string;
  cellClassName?: string;
};

export type DataTableProps<TData> = {
  data: TData[];
  columns: ColumnDef<TData>[];
  emptyLabel: string;
  ariaLabel?: string;
  getRowId?: (row: TData) => string;
};

export type UseDataTableOptions<TData> = Pick<
  DataTableProps<TData>,
  'data' | 'columns' | 'getRowId'
>;

export type DataTableInstanceProps<TData> = { table: TableInstance<TData> };

export type DataTableSortHeaderProps<TData> = { column: Column<TData>; label: string };
