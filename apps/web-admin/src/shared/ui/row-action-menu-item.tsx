import Link from 'next/link';

import type { RowActionMenuItemProps } from '@/shared/types';

import { DropdownMenuItem } from './dropdown-menu';

export const RowActionMenuItem = ({ item }: RowActionMenuItemProps) => {
  if (item.kind === 'link') {
    return (
      <DropdownMenuItem asChild>
        <Link href={item.href}>{item.label}</Link>
      </DropdownMenuItem>
    );
  }
  if (item.kind === 'callback') {
    return <DropdownMenuItem onSelect={item.onSelect}>{item.label}</DropdownMenuItem>;
  }
  return (
    <DropdownMenuItem
      variant={item.dialog.isDestructive ? 'destructive' : 'default'}
      onSelect={() => item.dialog.actions.openChange(true)}
    >
      {item.label}
    </DropdownMenuItem>
  );
};
