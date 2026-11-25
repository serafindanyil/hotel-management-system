import type { Column } from '@tanstack/react-table';

import { readColumnMeta } from './read-column-meta';

export const getColumnLabel = <TData>(column: Column<TData>): string => {
  const { label } = readColumnMeta(column.columnDef.meta);
  if (label) return label;
  const { header } = column.columnDef;
  return typeof header === 'string' ? header : column.id;
};
