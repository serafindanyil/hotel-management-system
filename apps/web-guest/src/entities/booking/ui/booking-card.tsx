import type { BookingCardProps } from '../types/booking-props';

import { ROUTES } from '@/shared/config';
import { formatDayMonthTime, formatMoney, formatStayRange } from '@/shared/lib';
import { Icon, RoomPhoto, TextLink } from '@/shared/ui';

import { BOOKING_COPY } from '../config/booking-copy';
import { buildBookingQuote } from '../lib/build-booking-quote';
import { formatNightCount } from '../lib/format-night-count';
import { BookingStatusBadge } from './booking-status-badge';

const CHARGES_ICON_NAMES = { withCharges: 'meals', withoutCharges: 'circleMinus' } as const;

const formatChargeNames = (booking: BookingCardProps['booking']): string =>
  booking.charges.map(({ label }) => label).join(BOOKING_COPY.extrasSeparator) ||
  BOOKING_COPY.noExtras;

export const BookingCard = ({ booking }: BookingCardProps) => {
  const quote = buildBookingQuote(booking);
  const chargesIcon =
    booking.charges.length > 0 ? CHARGES_ICON_NAMES.withCharges : CHARGES_ICON_NAMES.withoutCharges;

  return (
    <article className="flex flex-col border border-neutral-100 bg-surface-100 sm:flex-row">
      <RoomPhoto alt={booking.roomTitle} className="sm:w-72 sm:shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-md p-lg">
        <div className="flex flex-col gap-sm">
          <div className="flex flex-wrap items-start justify-between gap-md">
            <h2 className="text-title-md font-medium text-neutral-400">{booking.roomTitle}</h2>
            <BookingStatusBadge status={booking.status} />
          </div>
          <div className="flex flex-wrap items-center gap-x-lg gap-y-xs text-body-md text-neutral-400">
            <p className="flex items-center gap-xs">
              <Icon name="calendar" className="size-5 text-primary-300" />
              <span>
                {`${formatStayRange(booking.checkIn, booking.checkOut)}${BOOKING_COPY.nightsSeparator}${formatNightCount(quote.nights)}`}
              </span>
            </p>
            <p className="flex items-center gap-xs text-neutral-300">
              <Icon name={chargesIcon} className="size-5 text-primary-300" />
              <span>{formatChargeNames(booking)}</span>
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-lg border-t border-neutral-100 pt-md">
          <div className="flex flex-col gap-xs">
            <span className="font-price text-price-md font-semibold text-primary-300 tabular-nums">
              {`${BOOKING_COPY.totalLabel} ${formatMoney(quote.totalMinor)}`}
            </span>
            {booking.freeCancellationUntil && (
              <span className="text-body-sm text-neutral-300">
                {`${BOOKING_COPY.freeCancellationPrefix} ${formatDayMonthTime(booking.freeCancellationUntil)}`}
              </span>
            )}
          </div>
          <TextLink
            href={ROUTES.accountBookingDetails(booking.id)}
            className="inline-flex min-h-touch-target items-center gap-xs text-label-md"
          >
            {BOOKING_COPY.viewDetails}
            <Icon name="arrow" className="size-4" />
          </TextLink>
        </div>
      </div>
    </article>
  );
};
