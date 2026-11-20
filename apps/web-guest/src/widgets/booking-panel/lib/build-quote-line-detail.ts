import type { QuoteLineResponse } from '@/shared/types';

import type { ServiceUnit } from '../types/booking-panel-view';

import { BOOKING_COPY, formatNightCount } from '@/entities/booking';
import { formatMoney } from '@/shared/lib';

const DETAIL_BUILDERS = {
  PER_NIGHT: ({ quantity, unitPrice }: QuoteLineResponse): string =>
    `${formatNightCount(quantity)} ${BOOKING_COPY.timesSign} ${formatMoney(unitPrice.amountMinor)}`,
  PER_STAY: (): string => BOOKING_COPY.onceLabel,
} as const satisfies Record<ServiceUnit, (line: QuoteLineResponse) => string>;

export const buildQuoteLineDetail = (line: QuoteLineResponse): string =>
  DETAIL_BUILDERS[line.unit](line);
