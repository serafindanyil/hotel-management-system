export const moveItem = <TItem>(
  items: readonly TItem[],
  fromIndex: number,
  toIndex: number,
): TItem[] => {
  const next = items.slice();
  const [moved] = next.splice(fromIndex, 1);

  if (moved === undefined) return next;

  next.splice(toIndex, 0, moved);

  return next;
};
