'use client';

import type { DataTableSortHeaderProps } from '@/shared/types';

import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';

import { Button } from '../button';

const SORT_ICONS = {
  asc: ArrowUp,
  desc: ArrowDown,
  none: ArrowUpDown,
} as const;

export const DataTableSortHeader = <TData,>({ column, label }: DataTableSortHeaderProps<TData>) => {
  const SortIcon = SORT_ICONS[column.getIsSorted() || 'none'];

  return (
    <Button
      variant="ghost"
      size="sm"
      className="-ml-2.5 h-8"
      onClick={column.getToggleSortingHandler()}
    >
      {label}
      <SortIcon aria-hidden />
    </Button>
  );
};
