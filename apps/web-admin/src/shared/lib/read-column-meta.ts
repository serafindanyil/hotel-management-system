import type { DataTableColumnMeta } from '@/shared/types';

const readString = (source: object, key: keyof DataTableColumnMeta): string | undefined => {
  const value: unknown = Reflect.get(source, key);
  return typeof value === 'string' ? value : undefined;
};

export const readColumnMeta = (meta: unknown): DataTableColumnMeta => {
  if (typeof meta !== 'object' || meta === null) return {};
  return {
    label: readString(meta, 'label'),
    headClassName: readString(meta, 'headClassName'),
    cellClassName: readString(meta, 'cellClassName'),
  };
};
