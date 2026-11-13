import type { PageSearchParams } from '../types/room-filters';

const firstValue = (value: string | string[] | undefined): string | undefined =>
  Array.isArray(value) ? value[0] : value;

export const toSearchParams = (params: PageSearchParams): URLSearchParams => {
  const search = new URLSearchParams();
  for (const [name, value] of Object.entries(params)) {
    const first = firstValue(value);
    if (first !== undefined) search.set(name, first);
  }
  return search;
};
