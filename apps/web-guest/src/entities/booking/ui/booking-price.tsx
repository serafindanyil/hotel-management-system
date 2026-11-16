import type { BookingPriceProps } from '../types/booking-props';

import { formatDayMonthTime, formatMoney } from '@/shared/lib';
import { Icon } from '@/shared/ui';

import { BOOKING_COPY } from '../config/booking-copy';
import { buildBookingQuote } from '../lib/build-booking-quote';

export const BookingPrice = ({ booking }: BookingPriceProps) => {
  const quote = buildBookingQuote(booking);
  return (
    <section
      aria-label={BOOKING_COPY.priceHeading}
      className="flex flex-col gap-md border border-neutral-100 bg-surface-100 p-lg"
    >
      <h2 className="text-title-md font-medium text-primary-300">{BOOKING_COPY.priceHeading}</h2>
      <div className="flex flex-col gap-sm">
        {quote.lines.map((line) => (
          <div key={line.label} className="flex items-baseline justify-between gap-md text-body-lg text-neutral-400">
            <span>{`${line.label}: ${line.detail}`}</span>
            <span className="shrink-0 tabular-nums">{formatMoney(line.amountMinor)}</span>
          </div>
        ))}
      </div>
      <div className="flex items-baseline justify-between gap-md border-t border-neutral-100 pt-md">
        <span className="text-title-md font-medium text-primary-300">{BOOKING_COPY.totalLabel}</span>
        <span className="font-price text-price-lg font-semibold text-primary-300 tabular-nums">
          {formatMoney(quote.totalMinor)}
        </span>
      </div>
      <p className="flex items-center gap-xs text-body-md text-neutral-300">
        <Icon name="info" className="size-4 shrink-0" />
        <span>{BOOKING_COPY.payAtHotel}</span>
      </p>
      {booking.freeCancellationUntil && (
        <p className="text-body-sm text-neutral-300">
          {`${BOOKING_COPY.freeCancellationPrefix} ${formatDayMonthTime(booking.freeCancellationUntil)}`}
        </p>
      )}
    </section>
  );
};
