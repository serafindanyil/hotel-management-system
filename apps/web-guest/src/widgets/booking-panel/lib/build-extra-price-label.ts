import type { BookingExtraOption } from '../types/booking-panel-view';

import { formatMoney } from '@/shared/lib';

import { EXTRA_UNIT_LABELS } from '../config/booking-panel-copy';

export const buildExtraPriceLabel = ({
  unit,
  unitPriceMinor,
}: Pick<BookingExtraOption, 'unit' | 'unitPriceMinor'>): string =>
  `${formatMoney(unitPriceMinor)} / ${EXTRA_UNIT_LABELS[unit]}`;
