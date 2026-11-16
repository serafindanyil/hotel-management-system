import type { ChargeUnit, QuoteLine, StayCharge, StayQuote } from '../types/booking-view';

import { formatMoney } from '@/shared/lib';

import { BOOKING_COPY } from '../config/booking-copy';
import { formatNightCount } from './format-night-count';

type BuildStayQuoteOptions = {
  nights: number;
  nightlyPriceMinor: number;
  charges: readonly StayCharge[];
};

const AMOUNT_MAPPERS = {
  night: (unitPriceMinor: number, nights: number): number => unitPriceMinor * nights,
  stay: (unitPriceMinor: number): number => unitPriceMinor,
} as const satisfies Record<ChargeUnit, (unitPriceMinor: number, nights: number) => number>;

const DETAIL_MAPPERS = {
  night: (unitPriceMinor: number, nights: number): string =>
    `${formatNightCount(nights)} ${BOOKING_COPY.timesSign} ${formatMoney(unitPriceMinor)}`,
  stay: (): string => BOOKING_COPY.onceLabel,
} as const satisfies Record<ChargeUnit, (unitPriceMinor: number, nights: number) => string>;

const buildRoomCharge = (nightlyPriceMinor: number): StayCharge => ({
  label: BOOKING_COPY.roomLabel,
  unit: 'night',
  unitPriceMinor: nightlyPriceMinor,
});

const buildQuoteLine =
  (nights: number) =>
  (charge: StayCharge): QuoteLine => ({
    label: charge.label,
    detail: DETAIL_MAPPERS[charge.unit](charge.unitPriceMinor, nights),
    amountMinor: AMOUNT_MAPPERS[charge.unit](charge.unitPriceMinor, nights),
  });

const sumAmounts = (lines: readonly QuoteLine[]): number =>
  lines.reduce((total, line) => total + line.amountMinor, 0);

export const buildStayQuote = ({
  nights,
  nightlyPriceMinor,
  charges,
}: BuildStayQuoteOptions): StayQuote => {
  const lines = [buildRoomCharge(nightlyPriceMinor), ...charges].map(buildQuoteLine(nights));
  return { nights, lines, totalMinor: sumAmounts(lines) };
};
