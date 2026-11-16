import type { BookingExtraGroup, BookingExtraOption } from '../types/booking-panel-view';

import { EXTRA_GROUP_KEYS, EXTRA_GROUP_LABELS } from '../config/booking-panel-copy';

export const buildExtraGroups = (
  extras: readonly BookingExtraOption[],
): readonly BookingExtraGroup[] =>
  EXTRA_GROUP_KEYS.map((key) => ({
    key,
    label: EXTRA_GROUP_LABELS[key],
    extras: extras.filter((extra) => extra.group === key),
  })).filter((group) => group.extras.length > 0);
