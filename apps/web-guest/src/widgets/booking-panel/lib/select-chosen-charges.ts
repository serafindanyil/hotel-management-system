import type { BookingExtraId, BookingExtraOption } from '../types/booking-panel-view';

export const selectChosenCharges = (
  extras: readonly BookingExtraOption[],
  selectedIds: readonly BookingExtraId[],
): readonly BookingExtraOption[] => extras.filter(({ id }) => selectedIds.includes(id));
