import type { BookingExtraId } from '../types/booking-panel-view';

export const toggleExtraId = (
  selectedIds: readonly BookingExtraId[],
  extraId: BookingExtraId,
): readonly BookingExtraId[] =>
  selectedIds.includes(extraId)
    ? selectedIds.filter((selectedId) => selectedId !== extraId)
    : [...selectedIds, extraId];
