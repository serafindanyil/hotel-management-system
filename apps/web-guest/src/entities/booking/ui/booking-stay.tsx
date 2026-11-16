import type { BookingStayProps } from '../types/booking-props';

import { ROUTES } from '@/shared/config';
import { countNights } from '@/shared/lib';
import { Icon, RoomPhoto, TextLink } from '@/shared/ui';

import { BOOKING_COPY, CHECK_IN_TIME, CHECK_OUT_TIME } from '../config/booking-copy';
import { formatNightCount } from '../lib/format-night-count';
import { BookingCategoryChip } from './booking-category-chip';
import { BookingStayMoment } from './booking-stay-moment';

const PHOTO_SIZES = '(min-width: 40rem) 260px, 100vw';

export const BookingStay = ({ booking }: BookingStayProps) => {
  const nights = formatNightCount(countNights(booking.checkIn, booking.checkOut));
  return (
    <section
      aria-label={booking.roomTitle}
      className="flex flex-col border border-neutral-100 bg-surface-100 sm:flex-row sm:gap-lg sm:p-lg"
    >
      <RoomPhoto
        src={booking.photoSrc}
        alt={booking.roomTitle}
        sizes={PHOTO_SIZES}
        className="sm:w-stay-photo sm:shrink-0"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-md p-lg sm:p-0">
        <div className="flex flex-wrap items-center gap-sm">
          <BookingCategoryChip category={booking.category} className="order-1" />
          <span className="order-2 w-full text-title-md font-medium text-neutral-400 sm:order-3">
            {booking.roomTitle}
          </span>
          <TextLink
            href={ROUTES.roomDetails(booking.roomId)}
            className="order-3 inline-flex min-h-touch-target items-center gap-xs text-label-md sm:order-2 sm:ml-auto sm:min-h-0"
          >
            {BOOKING_COPY.viewRoom}
            <Icon name="arrow" className="size-4" />
          </TextLink>
        </div>
        <dl className="grid grid-cols-1 gap-sm border-t border-neutral-100 pt-md sm:grid-cols-3 lg:flex lg:gap-lg">
          <div className="flex flex-col gap-xs">
            <dt className="text-label-sm text-neutral-300">{BOOKING_COPY.checkInLabel}</dt>
            <dd className="text-body-md text-neutral-400 sm:text-body-sm lg:whitespace-nowrap">
              <BookingStayMoment
                isoDate={booking.checkIn}
                time={CHECK_IN_TIME}
                prefix={BOOKING_COPY.checkInPrefix}
              />
            </dd>
          </div>
          <div className="flex flex-col gap-xs">
            <dt className="text-label-sm text-neutral-300">{BOOKING_COPY.checkOutLabel}</dt>
            <dd className="text-body-md text-neutral-400 sm:text-body-sm lg:whitespace-nowrap">
              <BookingStayMoment
                isoDate={booking.checkOut}
                time={CHECK_OUT_TIME}
                prefix={BOOKING_COPY.checkOutPrefix}
              />
            </dd>
          </div>
          <div className="flex flex-col gap-xs">
            <dt className="text-label-sm text-neutral-300">{BOOKING_COPY.nightsLabel}</dt>
            <dd className="text-body-md text-neutral-400 tabular-nums sm:text-body-sm">{nights}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
};
