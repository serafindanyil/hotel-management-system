import type { ServiceResponse } from '@/shared/types';

import { formatMoney } from '@/shared/lib';

import { SERVICE_UNIT_LABELS } from '../config/booking-panel-copy';

export const buildExtraPriceLabel = ({
  price,
  unit,
}: Pick<ServiceResponse, 'price' | 'unit'>): string =>
  `${formatMoney(price.amountMinor)} / ${SERVICE_UNIT_LABELS[unit]}`;
