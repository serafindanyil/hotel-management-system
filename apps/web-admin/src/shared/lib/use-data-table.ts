'use client';

import type {
  OnChangeFn,
  PaginationState,
  SortingState,
  VisibilityState,
} from '@tanstack/react-table';
import type { UseDataTableOptions } from '@/shared/types';

import {
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { useState } from 'react';

import { DATA_TABLE_DEFAULT_PAGE_SIZE, DATA_TABLE_FIRST_PAGE_INDEX } from '@/shared/config';

const clampPageIndex = (pagination: PaginationState, rowCount: number): PaginationState => {
  const lastIndex = Math.max(
    Math.ceil(rowCount / pagination.pageSize) - 1,
    DATA_TABLE_FIRST_PAGE_INDEX,
  );
  return { ...pagination, pageIndex: Math.min(pagination.pageIndex, lastIndex) };
};

export const useDataTable = <TData>({ data, columns, getRowId }: UseDataTableOptions<TData>) => {
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: DATA_TABLE_FIRST_PAGE_INDEX,
    pageSize: DATA_TABLE_DEFAULT_PAGE_SIZE,
  });
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [sorting, setSorting] = useState<SortingState>([]);

  const handleSortingChange: OnChangeFn<SortingState> = (updater) => {
    setSorting(updater);
    setPagination((current) => ({ ...current, pageIndex: DATA_TABLE_FIRST_PAGE_INDEX }));
  };

  // TanStack Table hands back fresh functions each render, which the React Compiler cannot memoise;
  // this app does not run the compiler, so the hook is used as the library documents it.
  // eslint-disable-next-line react-hooks/incompatible-library -- see the two lines above
  return useReactTable({
    data,
    columns,
    getRowId,
    state: { pagination: clampPageIndex(pagination, data.length), columnVisibility, sorting },
    autoResetPageIndex: false,
    onPaginationChange: setPagination,
    onColumnVisibilityChange: setColumnVisibility,
    onSortingChange: handleSortingChange,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });
};
