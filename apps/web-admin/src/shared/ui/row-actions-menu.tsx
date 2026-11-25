'use client';

import type { RowActionsMenuProps } from '@/shared/types';

import { EllipsisVertical } from 'lucide-react';

import { DATA_TABLE_COPY } from '@/shared/config';

import { Button } from './button';
import { ConfirmActionDialog } from './confirm-action-dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from './dropdown-menu';
import { RowActionMenuItem } from './row-action-menu-item';

export const RowActionsMenu = ({ items }: RowActionsMenuProps) => (
  <>
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-sm">
          <EllipsisVertical aria-hidden />
          <span className="sr-only">{DATA_TABLE_COPY.openMenu}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {items.map((item) => (
          <RowActionMenuItem key={item.label} item={item} />
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
    {items.map((item) =>
      item.kind === 'confirm' ? <ConfirmActionDialog key={item.label} {...item.dialog} /> : null,
    )}
  </>
);
