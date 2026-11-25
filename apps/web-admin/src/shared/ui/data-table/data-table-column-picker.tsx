'use client';

import type { DataTableInstanceProps } from '@/shared/types';

import { ChevronDown, Columns3 } from 'lucide-react';

import { DATA_TABLE_COPY } from '@/shared/config';
import { getColumnLabel } from '@/shared/lib';

import { Button } from '../button';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '../dropdown-menu';

const MIN_VISIBLE_COLUMNS = 1;

export const DataTableColumnPicker = <TData,>({ table }: DataTableInstanceProps<TData>) => {
  const columns = table.getAllLeafColumns().filter((column) => column.getCanHide());
  const visibleCount = columns.filter((column) => column.getIsVisible()).length;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm">
          <Columns3 aria-hidden />
          {DATA_TABLE_COPY.columns}
          <ChevronDown aria-hidden />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-48">
        {columns.map((column) => (
          <DropdownMenuCheckboxItem
            key={column.id}
            checked={column.getIsVisible()}
            disabled={column.getIsVisible() && visibleCount <= MIN_VISIBLE_COLUMNS}
            onCheckedChange={column.toggleVisibility}
          >
            {getColumnLabel(column)}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
