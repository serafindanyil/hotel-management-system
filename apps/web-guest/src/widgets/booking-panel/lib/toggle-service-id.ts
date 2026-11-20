export const toggleServiceId = (
  selectedIds: readonly string[],
  serviceId: string,
): readonly string[] =>
  selectedIds.includes(serviceId)
    ? selectedIds.filter((selectedId) => selectedId !== serviceId)
    : [...selectedIds, serviceId];
