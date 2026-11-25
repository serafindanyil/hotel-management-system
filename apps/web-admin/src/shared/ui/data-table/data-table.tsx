'use client';

import type { DataTableProps } from '@/shared/types';

import { flexRender } from '@tanstack/react-table';

import { DATA_TABLE_MIN_PAGE_SIZE } from '@/shared/config';
import { readColumnMeta, useDataTable } from '@/shared/lib';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../table';
import { DataTablePagination } from './data-table-pagination';
import { DataTableToolbar } from './data-table-toolbar';

const ARIA_SORT = {
  asc: 'ascending',
  desc: 'descending',
  none: 'none',
} as const;

export const DataTable = <TData,>({ emptyLabel, ariaLabel, ...options }: DataTableProps<TData>) => {
  const table = useDataTable(options);
  const rows = table.getRowModel().rows;
  const hasPager = table.getPrePaginationRowModel().rows.length > DATA_TABLE_MIN_PAGE_SIZE;

  return (
    <div className="grid gap-3">
      <DataTableToolbar table={table} />
      <div className="overflow-hidden rounded-lg border">
        <Table aria-label={ariaLabel}>
          <TableHeader className="bg-muted">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    colSpan={header.colSpan}
                    aria-sort={
                      header.column.getCanSort()
                        ? ARIA_SORT[header.column.getIsSorted() || 'none']
                        : undefined
                    }
                    className={readColumnMeta(header.column.columnDef.meta).headClassName}
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    className={readColumnMeta(cell.column.columnDef.meta).cellClassName}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
            {rows.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={table.getVisibleLeafColumns().length}
                  className="text-muted-foreground h-24 text-center"
                >
                  {emptyLabel}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      {hasPager && <DataTablePagination table={table} />}
    </div>
  );
};
