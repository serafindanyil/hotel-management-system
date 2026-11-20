import type { BookingCharge, BookingView, ChargeUnit, PriceLine } from '../types/booking-view';

import { formatMoney } from '@/shared/lib';

import { BOOKING_COPY } from '../config/booking-copy';
import { formatNightCount } from './format-night-count';

const DETAIL_MAPPERS = {
  night: (unitPriceMinor: number, nights: number): string =>
    `${formatNightCount(nights)} ${BOOKING_COPY.timesSign} ${formatMoney(unitPriceMinor)}`,
  stay: (): string => BOOKING_COPY.onceLabel,
} as const satisfies Record<ChargeUnit, (unitPriceMinor: number, nights: number) => string>;

const buildRoomLine = ({ nights, nightlyPriceMinor }: BookingView): PriceLine => ({
  label: BOOKING_COPY.roomLabel,
  detail: DETAIL_MAPPERS.night(nightlyPriceMinor, nights),
  amountMinor: nightlyPriceMinor * nights,
});

const buildChargeLine =
  (nights: number) =>
  (charge: BookingCharge): PriceLine => ({
    label: charge.label,
    detail: DETAIL_MAPPERS[charge.unit](charge.unitPriceMinor, nights),
    amountMinor: charge.amountMinor,
  });

export const buildPriceLines = (booking: BookingView): readonly PriceLine[] => [
  buildRoomLine(booking),
  ...booking.charges.map(buildChargeLine(booking.nights)),
];
