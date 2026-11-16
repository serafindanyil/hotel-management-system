import type { BookingStayProps } from '../types/booking-props';

import { ROUTES } from '@/shared/config';
import { countNights, formatWeekdayDate } from '@/shared/lib';
import { Icon, RoomPhoto, TextLink } from '@/shared/ui';

import { BOOKING_COPY, CHECK_IN_TIME, CHECK_OUT_TIME } from '../config/booking-copy';
import { formatNightCount } from '../lib/format-night-count';

export const BookingStay = ({ booking }: BookingStayProps) => {
  const nights = formatNightCount(countNights(booking.checkIn, booking.checkOut));
  return (
    <section
      aria-label={booking.roomTitle}
      className="flex flex-col gap-lg border border-neutral-100 bg-surface-100 p-lg sm:flex-row"
    >
      <RoomPhoto alt={booking.roomTitle} className="sm:w-72 sm:shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col gap-md">
        <div className="flex flex-col gap-xs">
          <span className="text-title-md font-medium text-neutral-400">{booking.roomTitle}</span>
          <TextLink
            href={ROUTES.roomDetails(booking.roomId)}
            className="inline-flex min-h-touch-target items-center gap-xs text-label-md"
          >
            {BOOKING_COPY.viewRoom}
            <Icon name="arrow" className="size-4" />
          </TextLink>
        </div>
        <dl className="grid grid-cols-1 gap-md border-t border-neutral-100 pt-md sm:grid-cols-3">
          <div className="flex flex-col gap-xs">
            <dt className="text-label-sm text-neutral-300">{BOOKING_COPY.checkInLabel}</dt>
            <dd className="text-body-sm text-neutral-400">{`${formatWeekdayDate(booking.checkIn)}, ${CHECK_IN_TIME}`}</dd>
          </div>
          <div className="flex flex-col gap-xs">
            <dt className="text-label-sm text-neutral-300">{BOOKING_COPY.checkOutLabel}</dt>
            <dd className="text-body-sm text-neutral-400">{`${formatWeekdayDate(booking.checkOut)}, ${CHECK_OUT_TIME}`}</dd>
          </div>
          <div className="flex flex-col gap-xs">
            <dt className="text-label-sm text-neutral-300">{BOOKING_COPY.nightsLabel}</dt>
            <dd className="text-body-sm text-neutral-400 tabular-nums">{nights}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
};
