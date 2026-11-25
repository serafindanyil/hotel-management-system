'use client';

import type { DataTableInstanceProps } from '@/shared/types';

import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { useId } from 'react';

import { DATA_TABLE_COPY, DATA_TABLE_PAGE_SIZES } from '@/shared/config';

import { Button } from '../button';
import { Label } from '../label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../select';

export const DataTablePagination = <TData,>({ table }: DataTableInstanceProps<TData>) => {
  const pageSizeId = useId();
  const { pageIndex, pageSize } = table.getState().pagination;

  const handlePageSizeChange = (value: string): void => {
    table.setPageSize(Number(value));
  };

  const pagerButtons = [
    {
      key: 'first',
      Icon: ChevronsLeft,
      label: DATA_TABLE_COPY.firstPage,
      isDisabled: !table.getCanPreviousPage(),
      onClick: () => table.setPageIndex(0),
    },
    {
      key: 'previous',
      Icon: ChevronLeft,
      label: DATA_TABLE_COPY.previousPage,
      isDisabled: !table.getCanPreviousPage(),
      onClick: table.previousPage,
    },
    {
      key: 'next',
      Icon: ChevronRight,
      label: DATA_TABLE_COPY.nextPage,
      isDisabled: !table.getCanNextPage(),
      onClick: table.nextPage,
    },
    {
      key: 'last',
      Icon: ChevronsRight,
      label: DATA_TABLE_COPY.lastPage,
      isDisabled: !table.getCanNextPage(),
      onClick: () => table.setPageIndex(table.getPageCount() - 1),
    },
  ];

  return (
    <div className="flex flex-wrap items-center justify-end gap-x-6 gap-y-2">
      <div className="flex items-center gap-2">
        <Label htmlFor={pageSizeId} className="text-sm font-medium">
          {DATA_TABLE_COPY.rowsPerPage}
        </Label>
        <Select value={String(pageSize)} onValueChange={handlePageSizeChange}>
          <SelectTrigger id={pageSizeId} size="sm" className="w-20">
            <SelectValue />
          </SelectTrigger>
          <SelectContent side="top">
            {DATA_TABLE_PAGE_SIZES.map((size) => (
              <SelectItem key={size} value={String(size)}>
                {size}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <p className="text-sm font-medium" aria-live="polite">
        {DATA_TABLE_COPY.page(pageIndex + 1, Math.max(table.getPageCount(), 1))}
      </p>
      <div className="flex items-center gap-2">
        {pagerButtons.map(({ key, Icon, label, isDisabled, onClick }) => (
          <Button
            key={key}
            variant="outline"
            size="icon-sm"
            disabled={isDisabled}
            onClick={onClick}
          >
            <Icon aria-hidden />
            <span className="sr-only">{label}</span>
          </Button>
        ))}
      </div>
    </div>
  );
};
