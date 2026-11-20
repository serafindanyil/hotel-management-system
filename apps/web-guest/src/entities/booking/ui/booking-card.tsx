import type { BookingCardProps } from '../types/booking-props';

import { ROUTES } from '@/shared/config';
import { formatDayMonthTime, formatMoney, formatStayRange } from '@/shared/lib';
import { Icon, RoomPhoto, TextLink } from '@/shared/ui';

import { BOOKING_COPY } from '../config/booking-copy';
import { formatGuestCount } from '../lib/format-guest-count';
import { formatNightCount } from '../lib/format-night-count';
import { BookingCategoryChip } from './booking-category-chip';
import { BookingExtrasPills } from './booking-extras-pills';
import { BookingStatusBadge } from './booking-status-badge';

const PHOTO_SIZES = '(min-width: 40rem) 260px, 100vw';
const CHARGES_ICON_NAMES = { withCharges: 'meals', withoutCharges: 'circleMinus' } as const;

const formatChargeNames = (booking: BookingCardProps['booking']): string =>
  booking.charges.map(({ label }) => label).join(BOOKING_COPY.extrasSeparator) ||
  BOOKING_COPY.noExtras;

export const BookingCard = ({ booking }: BookingCardProps) => {
  const chargesIcon =
    booking.charges.length > 0 ? CHARGES_ICON_NAMES.withCharges : CHARGES_ICON_NAMES.withoutCharges;

  return (
    <article className="flex flex-col border border-neutral-100 bg-surface-100 sm:flex-row">
      <RoomPhoto
        src={booking.photoSrc}
        alt={booking.roomTitle}
        sizes={PHOTO_SIZES}
        className="sm:w-stay-photo sm:shrink-0"
      />
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-md p-lg">
        <div className="flex flex-col gap-sm">
          <div className="flex flex-wrap items-start gap-sm sm:items-center">
            <BookingCategoryChip category={booking.category} className="order-1 sm:order-2" />
            <BookingStatusBadge status={booking.status} className="order-2 ml-auto sm:order-3" />
            <h2 className="order-3 w-full text-title-md font-medium text-neutral-400 sm:order-1 sm:w-auto">
              {booking.roomTitle}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-x-lg gap-y-xs text-body-md text-neutral-400">
            <p className="flex items-center gap-xs">
              <Icon name="calendar" className="size-5 text-primary-300" />
              <span>
                {`${formatStayRange(booking.checkIn, booking.checkOut)}${BOOKING_COPY.nightsSeparator}${formatNightCount(booking.nights)}`}
              </span>
            </p>
            <p className="flex items-center gap-xs">
              <Icon name="guests" className="size-5 text-primary-300" />
              <span>{formatGuestCount(booking.guests)}</span>
            </p>
            <p className="hidden items-center gap-xs text-neutral-300 sm:flex">
              <Icon name={chargesIcon} className="size-5 text-primary-300" />
              <span>{formatChargeNames(booking)}</span>
            </p>
          </div>
          <BookingExtrasPills charges={booking.charges} className="sm:hidden" />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-lg gap-y-xs sm:flex-nowrap sm:border-t sm:border-neutral-100 sm:pt-md">
          <div className="contents sm:flex sm:flex-wrap sm:items-baseline sm:gap-x-lg sm:gap-y-xs">
            <span className="order-1 font-price text-price-md font-semibold text-primary-300 tabular-nums sm:order-none">
              {`${BOOKING_COPY.totalLabel} ${formatMoney(booking.totalMinor)}`}
            </span>
            {booking.freeCancellationUntil && (
              <span className="order-3 w-full text-body-sm text-neutral-300 sm:order-none sm:w-auto">
                {`${BOOKING_COPY.freeCancellationPrefix} ${formatDayMonthTime(booking.freeCancellationUntil)}`}
              </span>
            )}
          </div>
          <TextLink
            href={ROUTES.accountBookingDetails(booking.id)}
            className="order-2 inline-flex min-h-touch-target shrink-0 items-center gap-xs text-label-md sm:order-none"
          >
            {BOOKING_COPY.viewDetails}
            <Icon name="arrow" className="size-4" />
          </TextLink>
        </div>
      </div>
    </article>
  );
};
