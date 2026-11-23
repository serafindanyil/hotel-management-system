const EMPTY_ITEMS_COUNT = 0;

type ItemWithOptionalId = {
  id?: string | number | null;
};

const normalizeId = (id: string | number | null | undefined): string | null => {
  if (typeof id !== 'string' && typeof id !== 'number') return null;

  const trimmedId = String(id).trim();

  return trimmedId.length === EMPTY_ITEMS_COUNT ? null : trimmedId;
};

export const toOrderedIds = <TItem extends ItemWithOptionalId>(items: readonly TItem[]): string[] =>
  items.reduce<string[]>((acc, item) => {
    const normalizedId = normalizeId(item.id);

    if (normalizedId !== null) acc.push(normalizedId);

    return acc;
  }, []);

export const areOrderedIdsEqual = (left: readonly string[], right: readonly string[]): boolean => {
  if (left.length !== right.length) return false;

  return left.every((id, index) => id === right[index]);
};
